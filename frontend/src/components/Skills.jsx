import React from 'react';
import { Terminal, Layout, Server, Cpu } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      title: 'Languages',
      icon: <Terminal className="icon" size={24} style={{ color: 'var(--accent-primary)' }} />,
      skills: ['JavaScript (ES6+)', 'C++', 'Python', 'SQL', 'HTML5 & CSS3']
    },
    {
      title: 'Frontend Web',
      icon: <Layout className="icon" size={24} style={{ color: 'var(--accent-secondary)' }} />,
      skills: ['React.js', 'Vite', 'React Context API', 'Responsive Layouts', 'CSS Grid / Flexbox']
    },
    {
      title: 'Backend & DB',
      icon: <Server className="icon" size={24} style={{ color: 'var(--accent-warning)' }} />,
      skills: ['Node.js', 'Express.js', 'RESTful API Design', 'MongoDB & Mongoose', 'JWT Authentication']
    },
    {
      title: 'Tools & DevOps',
      icon: <Cpu className="icon" size={24} style={{ color: 'var(--accent-primary)' }} />,
      skills: ['Git & GitHub', 'Postman', 'NPM / Yarn', 'Linux Terminal', 'JSON API Testing']
    }
  ];

  return (
    <section id="skills" className="section" style={{ position: 'relative' }}>
      <div className="container">
        <h2 className="section-title">My Tech Stack</h2>
        <p className="section-subtitle">A compilation of languages, libraries, databases, and workflows I use frequently.</p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="glass-panel"
              style={{
                padding: '2.25rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.5rem',
                borderWidth: '1.2px'
              }}
            >
              {/* Category Header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '10px',
                  background: 'var(--border-color)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {category.icon}
                </div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>{category.title}</h3>
              </div>

              {/* Skills badges */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '0.5rem' }}>
                {category.skills.map((skill, i) => (
                  <div
                    key={i}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem',
                      padding: '0.6rem 0.8rem',
                      background: 'rgba(15, 23, 42, 0.02)',
                      border: '1px solid var(--border-color)',
                      borderRadius: '8px',
                      fontSize: '0.9rem',
                      fontWeight: 500,
                      transition: 'var(--transition-smooth)'
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.borderColor = 'var(--accent-primary)';
                      e.currentTarget.style.transform = 'translateX(4px)';
                      e.currentTarget.style.background = 'var(--glow-color)';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.borderColor = 'var(--border-color)';
                      e.currentTarget.style.transform = 'translateX(0)';
                      e.currentTarget.style.background = 'rgba(15, 23, 42, 0.02)';
                    }}
                  >
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent-primary)' }} />
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
