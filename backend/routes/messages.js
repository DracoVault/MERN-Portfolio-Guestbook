const express = require('express');
const router = express.Router();
const Message = require('../models/Message');
const auth = require('../middleware/auth');
const User = require('../models/User');

// In-memory messages array for Demo Mode, seeded with friendly starting comments
let mockMessages = [
  {
    _id: 'mock_msg_1',
    text: 'Hey Dhananjay! Great portfolio design. The MERN guestbook integration is super smooth. Let\'s connect! 💻',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
    user: {
      _id: 'mock_user_seed_1',
      name: 'Alex',
      picture: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Alex'
    }
  }
];

// @route   GET api/messages
// @desc    Get all guestbook messages
// @access  Public
router.get('/', async (req, res) => {
  const isDbConnected = req.app.get('dbConnected');

  try {
    if (isDbConnected) {
      const messages = await Message.find()
        .populate('user', ['name', 'picture', 'email'])
        .sort({ createdAt: -1 });
      res.json(messages);
    } else {
      // Return mock messages sorted newest first
      const sortedMocks = [...mockMessages].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      res.json(sortedMocks);
    }
  } catch (error) {
    console.error('Error fetching messages:', error);
    res.status(500).json({ msg: 'Server error retrieving messages' });
  }
});

// @route   POST api/messages
// @desc    Add a guestbook message
// @access  Private
router.post('/', auth, async (req, res) => {
  const { text } = req.body;

  if (!text || text.trim() === '') {
    return res.status(400).json({ msg: 'Message text is required' });
  }

  const isDbConnected = req.app.get('dbConnected');

  try {
    if (isDbConnected) {
      // Find the user object in the DB (req.user has user info from jwt payload)
      let dbUser;
      if (req.user.id.startsWith('mock_')) {
        // If they logged in mock but DB is now online, we can look by email or use dummy ID
        dbUser = await User.findOne({ email: req.user.email });
      } else {
        dbUser = await User.findById(req.user.id);
      }

      if (!dbUser) {
        // Create user if not found (e.g. if we are handling mixed auth states)
        dbUser = new User({
          googleId: req.user.googleId || `sub_${req.user.id}`,
          email: req.user.email,
          name: req.user.name,
          picture: req.user.picture
        });
        await dbUser.save();
      }

      const newMessage = new Message({
        user: dbUser._id,
        text: text.trim()
      });

      const savedMessage = await newMessage.save();
      
      // Populate user info for immediate response
      const populatedMessage = await Message.findById(savedMessage._id)
        .populate('user', ['name', 'picture', 'email']);

      res.json(populatedMessage);
    } else {
      // Demo Mode - append in memory
      const newMessage = {
        _id: `mock_msg_${Date.now()}`,
        text: text.trim(),
        createdAt: new Date().toISOString(),
        user: {
          _id: req.user.id,
          name: req.user.name,
          picture: req.user.picture,
          email: req.user.email
        }
      };

      mockMessages.push(newMessage);
      res.json(newMessage);
    }
  } catch (error) {
    console.error('Error saving message:', error);
    res.status(500).json({ msg: 'Server error saving message' });
  }
});

// @route   DELETE api/messages/:id
// @desc    Delete a guestbook message (only own messages or mock admin)
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  const isDbConnected = req.app.get('dbConnected');
  const messageId = req.params.id;

  try {
    if (isDbConnected) {
      const message = await Message.findById(messageId);
      if (!message) {
        return res.status(404).json({ msg: 'Message not found' });
      }

      // Check if message owner matches logged in user id
      // message.user can be an ObjectId or string
      if (message.user.toString() !== req.user.id) {
        return res.status(401).json({ msg: 'User not authorized to delete this message' });
      }

      await Message.findByIdAndDelete(messageId);
      res.json({ msg: 'Message deleted successfully', id: messageId });
    } else {
      // Demo Mode - delete from memory
      const messageIndex = mockMessages.findIndex(m => m._id === messageId);
      if (messageIndex === -1) {
        return res.status(404).json({ msg: 'Message not found' });
      }

      // Check authorization
      const msg = mockMessages[messageIndex];
      if (msg.user._id !== req.user.id) {
        return res.status(401).json({ msg: 'User not authorized to delete this message' });
      }

      mockMessages.splice(messageIndex, 1);
      res.json({ msg: 'Message deleted successfully (mock)', id: messageId });
    }
  } catch (error) {
    console.error('Error deleting message:', error);
    res.status(500).json({ msg: 'Server error deleting message' });
  }
});

module.exports = router;
