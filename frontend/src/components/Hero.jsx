import React from 'react';
import { Github, Linkedin, ArrowRight, Code2 } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        paddingTop: '6rem'
      }}
    >
      {/* Background Decorative Glow Blobs */}
      <div
        style={{
          position: 'absolute',
          top: '20%',
          right: '10%',
          width: '350px',
          height: '350px',
          background: 'radial-gradient(circle, var(--accent-primary) 0%, transparent 70%)',
          opacity: 0.15,
          zIndex: -1,
          borderRadius: '50%',
          filter: 'blur(50px)',
          animation: 'float 8s ease-in-out infinite'
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '15%',
          left: '5%',
          width: '300px',
          height: '300px',
          background: 'radial-gradient(circle, var(--accent-secondary) 0%, transparent 70%)',
          opacity: 0.15,
          zIndex: -1,
          borderRadius: '50%',
          filter: 'blur(40px)',
          animation: 'float 6s ease-in-out infinite alternate'
        }}
      />

      <div className="container animate-fade-in" style={{ zIndex: 2 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '4rem', alignItems: 'center' }} className="hero-grid">
          
          {/* Left Text Column */}
          <div>
            <div
              className="badge"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                marginBottom: '1.5rem',
                padding: '0.4rem 1rem',
                fontSize: '0.85rem'
              }}
            >
              <Code2 size={16} />
              <span>CSE Final Year Student</span>
            </div>

            <h1
              style={{
                fontSize: '4rem',
                lineHeight: 1.1,
                marginBottom: '1.5rem',
                fontWeight: 800,
                fontFamily: 'var(--font-heading)'
              }}
              className="hero-title"
            >
              Building digital <br />
              <span
                style={{
                  background: 'linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-secondary) 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}
              >
                experiences that matter
              </span>
            </h1>

            <p
              style={{
                fontSize: '1.15rem',
                color: 'var(--text-secondary)',
                marginBottom: '2.5rem',
                maxWidth: '600px',
                lineHeight: 1.7
              }}
            >
              Hi, I'm a final year Computer Science & Engineering student. I focus on creating modern, highly interactive, and optimized web systems using the MERN stack. Explore my work, see my technical skills, and don't forget to sign my live guestbook!
            </p>

            {/* CTAs & Social Links */}
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1.5rem' }}>
              <a href="#projects" className="btn btn-primary" style={{ padding: '0.9rem 1.8rem' }}>
                <span>Explore Projects</span>
                <ArrowRight size={18} />
              </a>
              <a href="#guestbook" className="btn btn-secondary" style={{ padding: '0.9rem 1.8rem' }}>
                <span>Sign Guestbook</span>
              </a>

              {/* Socials */}
              <div style={{ display: 'flex', gap: '1rem', borderLeft: '1px solid var(--border-color)', paddingLeft: '1.5rem' }} className="hero-socials">
                <a
                  href="https://github.com/DracoVault"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn"
                  title="GitHub Profile"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '45px',
                    height: '45px',
                    borderRadius: '50%',
                    background: 'var(--glass-bg)',
                    border: '1px solid var(--glass-border)',
                    boxShadow: 'var(--glass-shadow)',
                    transition: 'var(--transition-bounce)'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = 'translateY(-3px)';
                    e.currentTarget.style.color = 'var(--accent-primary)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.color = 'inherit';
                  }}
                >
                  <Github size={20} />
                </a>
                <a
                  href="https://www.linkedin.com/in/dhananjay-singh-jammoria-a6a60b229/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn"
                  title="LinkedIn Profile"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '45px',
                    height: '45px',
                    borderRadius: '50%',
                    background: 'var(--glass-bg)',
                    border: '1px solid var(--glass-border)',
                    boxShadow: 'var(--glass-shadow)',
                    transition: 'var(--transition-bounce)'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = 'translateY(-3px)';
                    e.currentTarget.style.color = 'var(--accent-primary)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.color = 'inherit';
                  }}
                >
                  <Linkedin size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Floating Banner/Graphics Column */}
          <div style={{ display: 'flex', justifyContent: 'center' }} className="hero-graphic-col">
            <div
              className="glass-panel animate-float"
              style={{
                width: '100%',
                maxWidth: '380px',
                padding: '2.5rem',
                borderWidth: '1.5px',
                position: 'relative'
              }}
            >
              <div
                style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '16px',
                  background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  marginBottom: '1.5rem'
                }}
              >
                <Code2 size={32} />
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>dhananjay.dev Portfolio</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
                This entire application is running on a live node backend, verified via JWT and persistent to MongoDB. Tweak the files to customize!
              </p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.85rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                  <span style={{ color: 'var(--text-tertiary)' }}>Location</span>
                  <strong>India / Remote</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                  <span style={{ color: 'var(--text-tertiary)' }}>University</span>
                  <strong>CSE Final Year</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-tertiary)' }}>Main Stack</span>
                  <strong>MERN + JWT</strong>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
            text-align: center;
          }
          .hero-title {
            font-size: 3rem !important;
          }
          .hero-graphic-col {
            order: -1;
          }
          .hero-socials {
            padding-left: 0 !important;
            border-left: none !important;
            margin-top: 1rem;
            width: 100%;
            justify-content: center;
          }
          .hero-grid > div:first-child {
            display: flex;
            flex-direction: column;
            align-items: center;
          }
        }
      `}</style>
    </section>
  );
}
