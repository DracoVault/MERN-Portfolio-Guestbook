import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { GoogleLogin } from '@react-oauth/google';
import { MessageSquare, Trash2, Send, ShieldAlert, Sparkles, UserCheck } from 'lucide-react';

export default function Guestbook() {
  const { user, token, isAuthenticated, loginWithGoogle, loginMock, logout } = useAuth();
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [loadingMessages, setLoadingMessages] = useState(true);
  const [submitError, setSubmitError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Demo Login Form States
  const [showDemoForm, setShowDemoForm] = useState(false);
  const [demoName, setDemoName] = useState('');
  const [demoEmail, setDemoEmail] = useState('');
  const [demoError, setDemoError] = useState('');

  // Fetch messages from backend
  const fetchMessages = async () => {
    try {
      const response = await fetch('/api/messages');
      if (response.ok) {
        const data = await response.json();
        setMessages(data);
      }
    } catch (err) {
      console.error('Failed to fetch messages:', err);
    } finally {
      setLoadingMessages(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      await loginWithGoogle(credentialResponse.credential);
      setSubmitError(null);
    } catch (err) {
      setSubmitError(err.message || 'Google Auth Verification failed');
    }
  };

  const handleGoogleFailure = () => {
    setSubmitError('Google OAuth Login flow closed or failed.');
  };

  const handleDemoSubmit = async (e) => {
    e.preventDefault();
    if (!demoName.trim() || !demoEmail.trim()) {
      setDemoError('Name and email are required');
      return;
    }
    try {
      await loginMock(demoName.trim(), demoEmail.trim());
      setDemoError('');
      setSubmitError(null);
    } catch (err) {
      setDemoError(err.message || 'Mock login failed');
    }
  };

  const handlePostMessage = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch('/api/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ text: text.trim() })
      });

      const data = await response.ok ? await response.json() : null;

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.msg || 'Failed to submit message');
      }

      setMessages((prev) => [data, ...prev]);
      setText('');
    } catch (err) {
      setSubmitError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteMessage = async (id) => {
    if (!window.confirm('Are you sure you want to delete your post?')) return;

    try {
      const response = await fetch(`/api/messages/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        setMessages((prev) => prev.filter((msg) => msg._id !== id));
      } else {
        const data = await response.json();
        alert(data.msg || 'Failed to delete message');
      }
    } catch (err) {
      console.error('Delete message error:', err);
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <section id="guestbook" className="section">
      <div className="container">
        <h2 className="section-title">Live Guestbook</h2>
        <p className="section-subtitle">Sign in and leave a message. This module is powered by MongoDB Atlas database persistence.</p>

        <div style={{ display: 'grid', gridTemplateColumns: '0.9fr 1.1fr', gap: '3rem', alignItems: 'start' }} className="guestbook-grid">
          
          {/* Left Column: Post Form / Auth */}
          <div className="glass-panel" style={{ padding: '2.5rem', borderWidth: '1.2px' }}>
            
            {!isAuthenticated ? (
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: 'var(--accent-primary)' }}>
                  <Sparkles size={20} />
                  <h3 style={{ fontSize: '1.4rem', fontWeight: 700 }}>Join the Guestbook</h3>
                </div>
                
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '2rem' }}>
                  Sign in with Google to post your message on my visitor feed. If you are verifying locally and haven't set up your Google keys yet, click "Use Demo Mode" to log in instantly.
                </p>

                {submitError && (
                  <div style={{
                    padding: '0.75rem 1rem',
                    background: 'rgba(239, 68, 68, 0.1)',
                    border: '1px solid rgba(239, 68, 68, 0.2)',
                    borderRadius: '8px',
                    color: '#ef4444',
                    fontSize: '0.85rem',
                    marginBottom: '1.5rem'
                  }}>
                    {submitError}
                  </div>
                )}

                {/* Authentication controls */}
                {!showDemoForm ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {/* Google Auth Button Wrapper */}
                    <div style={{ display: 'flex', justifyContent: 'center' }}>
                      <GoogleLogin
                        onSuccess={handleGoogleSuccess}
                        onError={handleGoogleFailure}
                        theme="filled_blue"
                        shape="pill"
                        text="signin_with"
                      />
                    </div>

                    <div style={{ textAlign: 'center', margin: '0.5rem 0', color: 'var(--text-tertiary)', fontSize: '0.85rem' }}>
                      — OR —
                    </div>

                    <button
                      onClick={() => setShowDemoForm(true)}
                      className="btn btn-secondary"
                      style={{ width: '100%' }}
                    >
                      Use Demo Mode
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleDemoSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label">Full Name</label>
                      <input
                        type="text"
                        placeholder="John Doe"
                        className="form-control"
                        value={demoName}
                        onChange={(e) => setDemoName(e.target.value)}
                        required
                      />
                    </div>
                    
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label">Email Address</label>
                      <input
                        type="email"
                        placeholder="john@example.com"
                        className="form-control"
                        value={demoEmail}
                        onChange={(e) => setDemoEmail(e.target.value)}
                        required
                      />
                    </div>

                    {demoError && (
                      <div style={{ color: '#ef4444', fontSize: '0.8rem' }}>{demoError}</div>
                    )}

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '0.5rem' }}>
                      <button
                        type="button"
                        onClick={() => {
                          setShowDemoForm(false);
                          setDemoError('');
                        }}
                        className="btn btn-secondary"
                      >
                        Cancel
                      </button>
                      <button type="submit" className="btn btn-primary">
                        Login Demo
                      </button>
                    </div>
                  </form>
                )}

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.5rem',
                    background: 'rgba(245, 158, 11, 0.08)',
                    border: '1px solid rgba(245, 158, 11, 0.15)',
                    padding: '0.75rem',
                    borderRadius: '8px',
                    fontSize: '0.8rem',
                    marginTop: '2rem',
                    color: 'var(--text-secondary)'
                  }}
                >
                  <ShieldAlert size={16} style={{ color: 'var(--accent-warning)', flexShrink: 0, marginTop: '2px' }} />
                  <span>
                    No credentials stored publicly. Demo mode profiles persist locally and store comments in the active node process memory.
                  </span>
                </div>

              </div>
            ) : (
              // Authenticated Message Post Form
              <form onSubmit={handlePostMessage} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <img
                      src={user.picture}
                      alt={user.name}
                      style={{ width: '40px', height: '40px', borderRadius: '50%', border: '2px solid var(--accent-primary)' }}
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <span>{user.name}</span>
                        {user.id.startsWith('mock_') && <span style={{ fontSize: '0.7rem', background: 'var(--border-color)', color: 'var(--text-tertiary)', padding: '1px 6px', borderRadius: '8px' }}>Demo</span>}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>{user.email}</div>
                    </div>
                  </div>
                  
                  <button
                    type="button"
                    onClick={logout}
                    className="btn btn-secondary"
                    style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}
                  >
                    Logout
                  </button>
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label" style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Leave a message</span>
                    <span style={{ fontSize: '0.8rem', fontWeight: 500, color: text.length > 450 ? '#ef4444' : 'var(--text-tertiary)' }}>
                      {text.length} / 500
                    </span>
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Nice portfolio! Best of luck..."
                    className="form-control"
                    maxLength={500}
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    style={{ resize: 'none' }}
                    required
                  />
                </div>

                {submitError && (
                  <div style={{ color: '#ef4444', fontSize: '0.85rem' }}>{submitError}</div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting || !text.trim()}
                  className="btn btn-primary"
                  style={{ gap: '0.5rem', width: '100%', opacity: !text.trim() ? 0.7 : 1 }}
                >
                  {isSubmitting ? 'Posting...' : 'Send Message'}
                  <Send size={16} />
                </button>
              </form>
            )}

          </div>

          {/* Right Column: Feed */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
              <MessageSquare size={22} style={{ color: 'var(--accent-secondary)' }} />
              <h3 style={{ fontSize: '1.4rem', fontWeight: 700 }}>Visitor Board</h3>
            </div>

            {loadingMessages ? (
              <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--text-tertiary)' }}>
                Loading visitor posts...
              </div>
            ) : messages.length === 0 ? (
              <div
                className="glass-panel"
                style={{
                  padding: '3rem 2rem',
                  textAlign: 'center',
                  color: 'var(--text-secondary)',
                  borderStyle: 'dashed'
                }}
              >
                No posts yet. Be the first to sign the guestbook!
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', maxHeight: '550px', overflowY: 'auto', paddingRight: '0.5rem' }} className="message-feed">
                {messages.map((msg) => {
                  const isOwner = user && msg.user && (msg.user._id === user.id || msg.user === user.id);
                  const authorName = msg.user ? msg.user.name : 'Anonymous';
                  const authorPic = msg.user ? msg.user.picture : `https://api.dicebear.com/7.x/adventurer/svg?seed=anon`;

                  return (
                    <div
                      key={msg._id}
                      className="glass-panel"
                      style={{
                        padding: '1.25rem 1.5rem',
                        borderWidth: '1.2px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.75rem',
                        transition: 'var(--transition-smooth)'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                          <img
                            src={authorPic}
                            alt={authorName}
                            style={{ width: '32px', height: '32px', borderRadius: '50%' }}
                            referrerPolicy="no-referrer"
                          />
                          <div>
                            <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                              {authorName}
                            </div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>
                              {formatDate(msg.createdAt)}
                            </div>
                          </div>
                        </div>

                        {isOwner && (
                          <button
                            onClick={() => handleDeleteMessage(msg._id)}
                            title="Delete post"
                            style={{
                              background: 'transparent',
                              border: 'none',
                              color: 'var(--text-tertiary)',
                              cursor: 'pointer',
                              padding: '4px',
                              borderRadius: '4px',
                              transition: 'var(--transition-smooth)'
                            }}
                            onMouseOver={(e) => {
                              e.currentTarget.style.color = '#ef4444';
                              e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.08)';
                            }}
                            onMouseOut={(e) => {
                              e.currentTarget.style.color = 'var(--text-tertiary)';
                              e.currentTarget.style.backgroundColor = 'transparent';
                            }}
                          >
                            <Trash2 size={16} />
                          </button>
                        )}
                      </div>

                      <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', wordBreak: 'break-word', whiteSpace: 'pre-wrap', lineHeight: 1.5 }}>
                        {msg.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </div>
      </div>
      
      <style>{`
        @media (max-width: 992px) {
          .guestbook-grid {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
        }
        .message-feed::-webkit-scrollbar {
          width: 5px;
        }
        .message-feed::-webkit-scrollbar-thumb {
          background: var(--border-color);
          border-radius: 10px;
        }
      `}</style>
    </section>
  );
}
