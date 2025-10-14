// components/Footer.js
import React, { useRef } from 'react';
import { FaGithub, FaInstagram, FaSoundcloud } from 'react-icons/fa';

const Footer = () => {
  const socialIconRefs = useRef([]);

  const handleMouseEnter = (index) => {
    if (socialIconRefs.current[index]) {
      socialIconRefs.current[index].style.background = 'rgba(100, 255, 218, 0.2)';
    }
  };

  const handleMouseLeave = (index) => {
    if (socialIconRefs.current[index]) {
      socialIconRefs.current[index].style.background = 'rgba(100, 255, 218, 0.1)';
    }
  };

  const styles = {
    footer: {
      background: 'linear-gradient(135deg, #0a192f 0%, #112240 100%)',
      padding: '40px 0 20px',
      position: 'relative',
      overflow: 'hidden',
      color: 'white',
      textAlign: 'center',
      borderTop: '1px solid rgba(100, 255, 218, 0.1)'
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
      padding: '0 20px'
    },
    socialIcons: {
      display: 'flex',
      justifyContent: 'center',
      gap: '25px',
      marginBottom: '25px'
    },
    socialIcon: {
      width: '50px',
      height: '50px',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'rgba(100, 255, 218, 0.1)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(100, 255, 218, 0.2)',
      color: '#64ffda',
      fontSize: '1.2rem',
      transition: 'all 0.3s ease',
      textDecoration: 'none'
    },
    copyright: {
      margin: '0',
      opacity: '0.8',
      fontSize: '1rem',
      color: '#8892b0'
    }
  };

  return (
    <footer style={styles.footer}>
      <div style={styles.backgroundPattern}></div>
      
      <div style={styles.content}>
        <div style={styles.socialIcons}>
          <a 
            href="https://github.com/1smA1loumA1" 
            target="_blank" 
            rel="noopener noreferrer" 
            style={styles.socialIcon}
            ref={el => socialIconRefs.current[0] = el}
            onMouseEnter={() => handleMouseEnter(0)}
            onMouseLeave={() => handleMouseLeave(0)}
          >
            <FaGithub size={20} />
          </a>
          <a 
            href="https://instagram.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            style={styles.socialIcon}
            ref={el => socialIconRefs.current[1] = el}
            onMouseEnter={() => handleMouseEnter(1)}
            onMouseLeave={() => handleMouseLeave(1)}
          >
            <FaInstagram size={20} />
          </a>
          <a 
            href="https://soundcloud.com/ismail-oumai" 
            target="_blank" 
            rel="noopener noreferrer" 
            style={styles.socialIcon}
            ref={el => socialIconRefs.current[2] = el}
            onMouseEnter={() => handleMouseEnter(2)}
            onMouseLeave={() => handleMouseLeave(2)}
          >
            <FaSoundcloud size={20} />
          </a>
        </div>
        
        <p style={styles.copyright}>&copy; 2025 ISMAIL OUMAI. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;