// components/About.js
import React, { useState, useEffect } from 'react';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  const styles = {
    container: {
      background: 'linear-gradient(135deg, #0a192f 0%, #112240 100%)',
      minHeight: '100vh',
      padding: '80px 0',
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center'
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
      marginBottom: '40px',
      background: 'linear-gradient(45deg, #ccd6f6, #64ffda)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
      textShadow: '0 4px 20px rgba(0,0,0,0.3)',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
      transition: 'opacity 0.8s ease, transform 0.8s ease'
    },
    lead: {
      fontSize: '1.5rem',
      fontWeight: '400',
      textAlign: 'center',
      marginBottom: '40px',
      lineHeight: '1.6',
      maxWidth: '800px',
      margin: '0 auto 40px',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
      transition: 'opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s',
      color: '#8892b0'
    },
    cardsContainer: {
      display: 'flex',
      justifyContent: 'center',
      flexWrap: 'wrap',
      gap: '30px',
      marginTop: '60px'
    },
    card: {
      background: 'rgba(17, 34, 64, 0.7)',
      backdropFilter: 'blur(20px)',
      borderRadius: '20px',
      padding: '30px',
      border: '1px solid rgba(100, 255, 218, 0.2)',
      transition: 'all 0.3s ease',
      width: '300px',
      textAlign: 'center',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
      transition: 'opacity 0.8s ease, transform 0.8s ease'
    },
    cardTitle: {
      fontSize: '1.8rem',
      fontWeight: '700',
      marginBottom: '15px',
      color: '#ccd6f6'
    },
    cardText: {
      fontSize: '1rem',
      lineHeight: '1.6',
      color: '#8892b0'
    },
    icon: {
      fontSize: '3rem',
      marginBottom: '20px',
      color: '#64ffda'
    },
    button: {
      padding: '15px 40px',
      borderRadius: '4px',
      border: '1px solid #64ffda',
      fontSize: '18px',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      display: 'inline-block',
      backdropFilter: 'blur(10px)',
      background: 'transparent',
      color: '#64ffda',
      marginTop: '40px',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
      transition: 'opacity 0.8s ease 0.4s, transform 0.8s ease 0.4s, background 0.3s ease',
      textTransform: 'uppercase',
      letterSpacing: '1px'
    }
  };

  return (
    <section id="about" style={styles.container}>
      <div style={styles.backgroundPattern}></div>
      
      <div style={styles.content}>
        <h2 style={styles.title}>About Me</h2>
        <p style={styles.lead}>
          Passionate Full-Stack Developer and Music Producer with a love for creating innovative 
          and engaging digital experiences. I thrive on turning complex problems into elegant solutions, 
          whether in code or in music.
        </p>
        
        <div style={styles.cardsContainer}>
          <div 
            style={{...styles.card, transitionDelay: '0.1s'}}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-5px) scale(1.02)';
              e.target.style.boxShadow = '0 15px 40px rgba(0,0,0,0.3)';
              e.target.style.borderColor = 'rgba(100, 255, 218, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0) scale(1)';
              e.target.style.boxShadow = 'none';
              e.target.style.borderColor = 'rgba(100, 255, 218, 0.2)';
            }}
          >
            <div style={styles.icon}>💻</div>
            <h3 style={styles.cardTitle}>Development</h3>
            <p style={styles.cardText}>
              Creating responsive, user-friendly web applications with modern technologies 
              like React, Node.js, and various databases.
            </p>
          </div>
          
          <div 
            style={{...styles.card, transitionDelay: '0.2s'}}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-5px) scale(1.02)';
              e.target.style.boxShadow = '0 15px 40px rgba(0,0,0,0.3)';
              e.target.style.borderColor = 'rgba(100, 255, 218, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0) scale(1)';
              e.target.style.boxShadow = 'none';
              e.target.style.borderColor = 'rgba(100, 255, 218, 0.2)';
            }}
          >
            <div style={styles.icon}>🎵</div>
            <h3 style={styles.cardTitle}>Music Production</h3>
            <p style={styles.cardText}>
              Crafting immersive audio experiences with expertise in composition, 
              mixing, and mastering across various genres.
            </p>
          </div>
          
          <div 
            style={{...styles.card, transitionDelay: '0.3s'}}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-5px) scale(1.02)';
              e.target.style.boxShadow = '0 15px 40px rgba(0,0,0,0.3)';
              e.target.style.borderColor = 'rgba(100, 255, 218, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0) scale(1)';
              e.target.style.boxShadow = 'none';
              e.target.style.borderColor = 'rgba(100, 255, 218, 0.2)';
            }}
          >
            <div style={styles.icon}>🚀</div>
            <h3 style={styles.cardTitle}>Innovation</h3>
            <p style={styles.cardText}>
              Bridging technology and creativity to build unique solutions that 
              stand out in both digital and musical landscapes.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;