import React from 'react';
import { User, Calendar, BookOpen, Trophy } from 'lucide-react';

export default function About() {
  const stats = [
    { label: 'CGPA', value: '8.1 / 10', icon: <BookOpen className="icon" style={{ color: 'var(--accent-primary)' }} /> },
    { label: 'Projects Done', value: '5+', icon: <Trophy className="icon" style={{ color: 'var(--accent-secondary)' }} /> },
    { label: 'LeetCode Count', value: '120+', icon: <User className="icon" style={{ color: 'var(--accent-warning)' }} /> }
  ];

  const timeline = [
    {
      year: '2022',
      title: 'First Steps in CSE',
      description: 'Learned fundamentals of computer systems, programming with Python/C++, and basic Data Structures.'
    },
    {
      year: '2024',
      title: 'Full Stack Exploration',
      description: 'Discovered web architectures. Mastered Javascript, Node, and React. Built web apps and collaborative projects.'
    },
    {
      year: '2026',
      title: 'Final Year & Graduation',
      description: 'Specializing in MERN stack integrations, cloud systems, and preparing for professional software roles.'
    }
  ];

  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">A brief overview of my academic background, programming journey, and aspirations.</p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }} className="about-grid">
          
          {/* Bio Column */}
          <div>
            <h3 style={{ fontSize: '1.75rem', marginBottom: '1.25rem' }}>Who I Am</h3>
            
            {/* The user requested: "write something about me in that as well which i will add later" */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', color: 'var(--text-secondary)' }}>
              <p>
                I am a final-year Computer Science & Engineering student with a deep interest in software engineering, database design, and web app architectures. Over the course of my engineering studies, I have focused on solving real-world challenges through code, balancing solid theoretical frameworks with modern development technologies.
              </p>
              <p>
                [Note: You can easily customize this bio later by editing the file <code style={{ color: 'var(--accent-primary)', background: 'var(--border-color)', padding: '2px 5px', borderRadius: '4px', fontSize: '0.85rem' }}>frontend/src/components/About.jsx</code> to fit your specific background, projects, or professional achievements!]
              </p>
              <p>
                Currently, I am looking for full-time opportunities where I can apply my skills in MERN stack development, cloud deployment, and system design to contribute to impactful software solutions.
              </p>
            </div>

            {/* Stats Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.25rem', marginTop: '2.5rem' }} className="about-stats">
              {stats.map((stat, i) => (
                <div
                  key={i}
                  className="glass-panel"
                  style={{
                    padding: '1.25rem',
                    textAlign: 'center',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}
                >
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    background: 'var(--border-color)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    {stat.icon}
                  </div>
                  <div style={{ fontSize: '1.35rem', fontWeight: 800 }}>{stat.value}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)', fontWeight: 600 }}>{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline Column */}
          <div>
            <h3 style={{ fontSize: '1.75rem', marginBottom: '1.5rem' }}>My Education Timeline</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', position: 'relative', paddingLeft: '2rem' }}>
              
              {/* Vertical line indicator */}
              <div style={{
                position: 'absolute',
                left: '7px',
                top: '10px',
                bottom: '10px',
                width: '2px',
                background: 'linear-gradient(180deg, var(--accent-primary), var(--accent-secondary))',
                opacity: 0.3
              }} />

              {timeline.map((item, index) => (
                <div key={index} style={{ position: 'relative' }}>
                  {/* Timeline point */}
                  <div style={{
                    position: 'absolute',
                    left: '-2.4rem',
                    top: '5px',
                    width: '16px',
                    height: '16px',
                    borderRadius: '50%',
                    background: index === timeline.length - 1 ? 'var(--accent-secondary)' : 'var(--accent-primary)',
                    border: '3px solid var(--bg-primary)',
                    boxShadow: '0 0 10px var(--glow-color)',
                    zIndex: 2
                  }} />

                  <span style={{
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    color: 'var(--accent-primary)',
                    background: 'var(--glow-color)',
                    padding: '2px 8px',
                    borderRadius: '12px',
                    display: 'inline-block',
                    marginBottom: '0.5rem'
                  }}>
                    {item.year}
                  </span>
                  
                  <h4 style={{ fontSize: '1.15rem', marginBottom: '0.5rem', fontWeight: 700 }}>{item.title}</h4>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{item.description}</p>
                </div>
              ))}

            </div>
          </div>

        </div>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 3.5rem !important;
          }
        }
        @media (max-width: 480px) {
          .about-stats {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
