// components/Projects.js
import React, { useState, useEffect } from 'react';

const Projects = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "A full-stack e-commerce solution with React frontend, Node.js backend, and MongoDB database.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80",
      tags: ["React", "Node.js", "MongoDB", "Stripe"],
      link: "#"
    },
    {
      id: 2,
      title: "Music Production App",
      description: "A web-based digital audio workstation with real-time collaboration features.",
      image: "/music.png",
      tags: ["Web Audio API", "Firebase", "React", "Tone.js"],
      link: "https://soundcloud.com/ismail-oumai"
    },
    {
      id: 3,
      title: "Task Management System",
      description: "A productivity app with drag-and-drop functionality and team collaboration features.",
      image: "/TO DO LIST.png",
      tags: ["React", "Redux", "Express", "PostgreSQL"],
      link: "/advanced-todo-list.html"
    }
  ];

  const styles = {
    container: {
      background: 'linear-gradient(135deg, #0a192f 0%, #112240 100%)',
      minHeight: '100vh',
      padding: '80px 0',
      position: 'relative',
      overflow: 'hidden'
    },
    backgroundPattern: {
      position: 'absolute',
      top: '0',
      left: '0',
      right: '0',
      bottom: '0',
      opacity: '0.1',
      backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2364ffda' fill-opacity='0.1'%3E%3Cpath d='m36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
    },
    content: {
      position: 'relative',
      zIndex: 2,
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 20px',
      color: 'white'
    },
    title: {
      fontSize: '4rem',
      fontWeight: '800',
      textAlign: 'center',
      marginBottom: '60px',
      background: 'linear-gradient(45deg, #ccd6f6, #64ffda)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
      textShadow: '0 4px 20px rgba(0,0,0,0.3)',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
      transition: 'opacity 0.8s ease, transform 0.8s ease'
    },
    projectsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
      gap: '30px',
      padding: '0 20px'
    },
    projectCard: {
      background: 'rgba(17, 34, 64, 0.7)',
      backdropFilter: 'blur(20px)',
      borderRadius: '20px',
      overflow: 'hidden',
      border: '1px solid rgba(100, 255, 218, 0.2)',
      transition: 'all 0.3s ease',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
      transition: 'opacity 0.8s ease, transform 0.8s ease'
    },
    projectImage: {
      width: '100%',
      height: '250px',
      objectFit: 'cover',
      display: 'block'
    },
    projectContent: {
      padding: '25px'
    },
    projectTitle: {
      fontSize: '1.8rem',
      fontWeight: '700',
      margin: '0 0 15px 0',
      color: '#ccd6f6'
    },
    projectDescription: {
      fontSize: '1rem',
      lineHeight: '1.6',
      color: '#8892b0',
      margin: '0 0 20px 0'
    },
    tagsContainer: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '10px',
      marginBottom: '25px'
    },
    tag: {
      padding: '5px 15px',
      borderRadius: '20px',
      background: 'rgba(100, 255, 218, 0.1)',
      color: '#64ffda',
      fontSize: '0.8rem',
      fontWeight: '500',
      border: '1px solid rgba(100, 255, 218, 0.2)'
    },
    projectButton: {
      padding: '12px 30px',
      borderRadius: '4px',
      border: '1px solid #64ffda',
      fontSize: '16px',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      background: 'transparent',
      color: '#64ffda',
      textDecoration: 'none',
      display: 'inline-block',
      textTransform: 'uppercase',
      letterSpacing: '1px'
    }
  };

  useEffect(() => {
    const styleSheet = document.createElement("style");
    styleSheet.type = "text/css";
    styleSheet.innerText = `
      @keyframes fadeInUp {
        from {
          opacity: 0;
          transform: translateY(30px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
    `;
    document.head.appendChild(styleSheet);
    return () => document.head.removeChild(styleSheet);
  }, []);

  return (
    <section id="projects" style={styles.container}>
      <div style={styles.backgroundPattern}></div>
      
      <div style={styles.content}>
        <h2 style={styles.title}>My Projects</h2>
        
        <div style={styles.projectsGrid}>
          {projects.map((project, index) => (
            <div 
              key={project.id}
              style={{
                ...styles.projectCard,
                transitionDelay: `${index * 0.1}s`
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px) scale(1.02)';
                e.currentTarget.style.boxShadow = '0 15px 40px rgba(0,0,0,0.3)';
                e.currentTarget.style.borderColor = 'rgba(100, 255, 218, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.borderColor = 'rgba(100, 255, 218, 0.2)';
              }}
            >
              <img 
                src={project.image} 
                alt={project.title}
                style={styles.projectImage}
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/350x250/112240/64ffda?text=Project+Image';
                }}
              />
              
              <div style={styles.projectContent}>
                <h3 style={styles.projectTitle}>{project.title}</h3>
                <p style={styles.projectDescription}>{project.description}</p>
                
                <div style={styles.tagsContainer}>
                  {project.tags.map(tag => (
                    <span key={tag} style={styles.tag}>{tag}</span>
                  ))}
                </div>
                
                <a 
                  href={project.link} 
                  style={styles.projectButton}
                  onMouseEnter={(e) => {
                    e.target.style.background = 'rgba(100, 255, 218, 0.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'transparent';
                  }}
                >
                  View Project
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;