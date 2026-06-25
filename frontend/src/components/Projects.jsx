import React from 'react';
import { ExternalLink, Github, FolderGit2 } from 'lucide-react';

export default function Projects() {
  const projectList = [
    {
      title: 'MERN Portfolio & Guestbook',
      description: 'The portfolio website you are looking at right now! Features secure Google login and JWT credentials to post to a live visitor board.',
      tags: ['React', 'Express', 'MongoDB', 'JWT Auth', 'Google API'],
      github: 'https://github.com/DracoVault',
      color: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)'
    },
    {
      title: 'AI Pathfinding Visualizer',
      description: 'An interactive canvas app demonstrating search path algorithms (Dijkstra, A*, BFS, DFS) with custom grid layouts and speed controllers.',
      tags: ['HTML5 Canvas', 'React', 'Algorithms', 'CSS Grid'],
      github: 'https://github.com/DracoVault',
      color: 'linear-gradient(135deg, #10b981 0%, #3b82f6 100%)'
    },
    {
      title: 'Secure Decentralized Vault',
      description: 'A file-sharing system featuring client-side AES decryption, chunked uploads, and cryptographically verified storage paths.',
      tags: ['Node.js', 'Express', 'Cryptography', 'MongoDB', 'React'],
      github: 'https://github.com/DracoVault',
      color: 'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)'
    }
  ];

  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title">My Projects</h2>
        <p className="section-subtitle">A collection of academic and side projects demonstrating software development end-to-end.</p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem' }}>
          {projectList.map((project, index) => (
            <div
              key={index}
              className="glass-panel"
              style={{
                display: 'flex',
                flexDirection: 'column',
                borderRadius: '16px',
                overflow: 'hidden',
                borderWidth: '1.2px',
                height: '100%'
              }}
            >
              {/* Project Card Header Visual */}
              <div
                style={{
                  height: '140px',
                  background: project.color,
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  opacity: 0.85
                }}
              >
                <FolderGit2 size={48} style={{ opacity: 0.8, filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.25))' }} />
                
                <div style={{
                  position: 'absolute',
                  top: '12px',
                  right: '12px',
                  background: 'rgba(0, 0, 0, 0.3)',
                  backdropFilter: 'blur(4px)',
                  padding: '4px 10px',
                  borderRadius: '12px',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  letterSpacing: '0.05em'
                }}>
                  SOURCE CODE
                </div>
              </div>

              {/* Card Body */}
              <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', flexGrow: 1, gap: '1rem' }}>
                <h3 style={{ fontSize: '1.35rem', fontWeight: 800 }}>{project.title}</h3>
                
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.6, flexGrow: 1 }}>
                  {project.description}
                </p>

                {/* Badges */}
                <div className="badge-list" style={{ marginTop: '0.5rem', marginBottom: '1.25rem' }}>
                  {project.tags.map((tag, i) => (
                    <span key={i} className="badge">{tag}</span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div style={{ marginTop: 'auto' }}>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                    style={{ gap: '0.5rem', width: '100%', padding: '0.75rem 0' }}
                  >
                    <Github size={18} />
                    <span>View on GitHub</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
