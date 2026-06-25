# 🚀 MERN Portfolio Guestbook

A full-stack MERN (MongoDB, Express, React, Node.js) application that combines a professional portfolio website with an interactive guestbook. Users can authenticate with Google OAuth or use mock login (demo mode) to leave messages.

## ✨ Features

- **Google OAuth Authentication**: Secure login using Google accounts
- **Mock Login/Demo Mode**: Try the app without Google credentials or MongoDB
- **Interactive Guestbook**: Leave and view messages from visitors
- **Responsive Design**: Built with React and modern UI components (Lucide React)
- **Database Flexibility**: Works with MongoDB or in-memory storage for development
- **Message Management**: Delete your own messages anytime
- **JWT Session Management**: Secure token-based authentication
- **Production Ready**: Serves static React build in production

## 🛠️ Tech Stack

### Backend
- **Node.js + Express.js** - Server framework
- **MongoDB + Mongoose** - Database (with optional mock mode)
- **JWT (jsonwebtoken)** - Session tokens
- **Google Auth Library** - OAuth2 verification
- **CORS** - Cross-origin request handling
- **Dotenv** - Environment configuration

### Frontend
- **React 19.2** - UI framework
- **Vite** - Build tool and dev server
- **React OAuth Google** - Google sign-in integration
- **Lucide React** - Icon library
- **ESLint** - Code quality

## 📁 Project Structure

```
MERN-Portfolio-Guestbook/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── middleware/
│   │   └── auth.js               # JWT verification middleware
│   ├── models/
│   │   ├── User.js               # User schema
│   │   └── Message.js            # Guestbook message schema
│   ├── routes/
│   │   ├── auth.js               # Google OAuth & mock login
│   │   └── messages.js           # Guestbook CRUD operations
│   ├── .env.example              # Backend environment template
│   ├── package.json              # Backend dependencies
│   └── server.js                 # Express server setup
│
├── frontend/
│   ├── src/
│   │   ├── main.jsx              # React entry point
│   │   ├── App.jsx               # Main component
│   │   ├── components/           # React components
│   │   └── styles/               # CSS styles
│   ├── index.html                # HTML template
│   ├── .env.example              # Frontend environment template
│   ├── package.json              # Frontend dependencies
│   └── vite.config.js            # Vite configuration
│
└── README.md                      # This file
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **MongoDB** (optional - app works in demo mode without it)
- **Google OAuth Client ID** (optional - app works in demo mode without it)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/DracoVault/MERN-Portfolio-Guestbook.git
   cd MERN-Portfolio-Guestbook
   ```

2. **Setup Backend**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   # Edit .env with your configuration (see Configuration section)
   ```

3. **Setup Frontend**
   ```bash
   cd ../frontend
   npm install
   cp .env.example .env
   # Edit .env with your Google Client ID if using OAuth
   ```

## ⚙️ Configuration

### Backend Environment Variables (`.env`)

```dotenv
# Server Port
PORT=5000

# MongoDB Connection String (optional for demo mode)
# Example: mongodb+srv://username:password@cluster.mongodb.net/portfolio?retryWrites=true&w=majority
MONGO_URI=

# Google OAuth Client ID (optional for demo mode)
# Get from: https://console.developers.google.com/
GOOGLE_CLIENT_ID=

# JWT Secret for session tokens (change to a secure random string)
JWT_SECRET=your_super_secret_key_here
```

### Frontend Environment Variables (`.env`)

```dotenv
# Google OAuth Client ID (must match backend)
VITE_GOOGLE_CLIENT_ID=
```

### Getting Google OAuth Credentials

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable the Google+ API
4. Create OAuth 2.0 credentials (Web Application)
5. Add authorized redirect URIs:
   - `http://localhost:5000`
   - `http://localhost:5173`
   - Your production domain
6. Copy the Client ID and add to both `.env` files

## 🎮 Running the Application

### Development Mode (with Demo Mode Support)

**Terminal 1 - Backend**
```bash
cd backend
npm run dev
# Server runs on http://localhost:5000
# Available in demo mode without MONGO_URI or GOOGLE_CLIENT_ID
```

**Terminal 2 - Frontend**
```bash
cd frontend
npm run dev
# Dev server runs on http://localhost:5173
```

### Production Build

```bash
# Build frontend
cd frontend
npm run build

# Start backend in production mode (serves frontend build)
cd ../backend
NODE_ENV=production npm start
# App runs on http://localhost:5000
```

## 📡 API Endpoints

### Authentication

#### Google OAuth Login
- **POST** `/api/auth/google`
- **Body**: `{ credential: "google_id_token" }`
- **Response**: `{ token, user }`

#### Mock Login (Demo Mode)
- **POST** `/api/auth/mock`
- **Body**: `{ name: "Your Name", email: "email@example.com", picture?: "optional_url" }`
- **Response**: `{ token, user, msg: "Logged in successfully using Demo Mode!" }`

### Guestbook Messages

#### Get All Messages
- **GET** `/api/messages`
- **Access**: Public
- **Response**: Array of messages with user info

#### Add Message
- **POST** `/api/messages`
- **Headers**: `Authorization: Bearer {token}`
- **Body**: `{ text: "Your message here" }`
- **Response**: Created message object

#### Delete Message
- **DELETE** `/api/messages/:id`
- **Headers**: `Authorization: Bearer {token}`
- **Access**: Only message owner
- **Response**: `{ msg: "Message deleted successfully", id }`

### System Status

#### Server Status
- **GET** `/api/status`
- **Response**: 
  ```json
  {
    "status": "online",
    "database": "connected" | "running in demo mode (in-memory)",
    "googleAuth": "configured" | "not configured (using mock login)"
  }
  ```

## 🎯 Demo Mode

The application is designed to work **completely offline** without MongoDB or Google OAuth:

- **No MongoDB?** ✅ Works with in-memory storage
- **No Google credentials?** ✅ Use mock login
- **Lost data on restart?** ✅ Expected in demo mode - data persists per session

Perfect for development, testing, and demonstrations!

## 🔐 Security Features

- **JWT Authentication**: Signed tokens with expiration (7 days)
- **Google OAuth 2.0**: Verified tokens via Google Auth Library
- **CORS Protection**: Configured for localhost development
- **Message Authorization**: Users can only delete their own messages
- **Demo Mode Tokens**: Self-contained base64 encoded tokens for fallback

## 🧪 Testing

### Manual Testing Checklist

- [ ] Mock login works without credentials
- [ ] Can post a message when authenticated
- [ ] Can see all messages on the page
- [ ] Can delete only own messages
- [ ] Server status endpoint shows correct connection states
- [ ] Google OAuth works (if credentials provided)
- [ ] Production build serves correctly

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| **MongoDB connection fails** | App automatically falls back to demo mode. Check `MONGO_URI` is valid or leave blank to use in-memory storage. |
| **Google login fails** | Verify `GOOGLE_CLIENT_ID` is in both backend and frontend `.env`. Check redirect URIs in Google Cloud Console. |
| **Frontend can't reach backend** | Ensure backend is running on port 5000. Check CORS configuration in `backend/server.js`. |
| **Port 5000 already in use** | Change `PORT` in backend `.env` and update frontend API calls. |
| **Messages not persisting** | Running in demo mode (in-memory). Set `MONGO_URI` to persist to MongoDB. |

## 📝 Environment Fallbacks

The app has intelligent fallback chains:

```
Google Login → Mock Login (no Google credentials)
MongoDB → In-Memory Storage (no MongoDB)
Production Build → Development Mode (no build)
```

This ensures the app always works, even if completely misconfigured!

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

**DracoVault** - [GitHub Profile](https://github.com/DracoVault)

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 🎓 Learn More

- [Express.js Documentation](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Vite Documentation](https://vitejs.dev/)
- [Google OAuth 2.0](https://developers.google.com/identity/protocols/oauth2)

---

**Made with ❤️ by DracoVault**

Built as a demonstration of full-stack MERN development with a focus on:
- Seamless authentication
- Demo-first design philosophy
- Production-ready code structure
- Responsive user experience
