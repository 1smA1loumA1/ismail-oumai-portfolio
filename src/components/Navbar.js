// components/Navbar.js
import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const styles = {
    navbar: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      background: isScrolled ? 'rgba(10, 25, 47, 0.95)' : 'transparent',
      backdropFilter: isScrolled ? 'blur(10px)' : 'none',
      padding: '15px 0',
      transition: 'all 0.3s ease',
      borderBottom: isScrolled ? '1px solid rgba(100, 255, 218, 0.1)' : 'none'
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 20px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    brand: {
      color: '#64ffda',
      fontSize: '1.8rem',
      fontWeight: '700',
      textDecoration: 'none',
      letterSpacing: '-0.5px',
      textShadow: '0 0 10px rgba(100, 255, 218, 0.3)'
    },
    navList: {
      display: 'flex',
      listStyle: 'none',
      gap: '30px',
      margin: 0,
      padding: 0,
      alignItems: 'center'
    },
    navItem: {
      display: 'inline-block'
    },
    navLink: {
      color: '#ccd6f6',
      textDecoration: 'none',
      fontSize: '1.1rem',
      fontWeight: '500',
      transition: 'all 0.3s ease',
      padding: '8px 0',
      position: 'relative',
      letterSpacing: '0.5px'
    },
    navLinkAfter: {
      content: '""',
      position: 'absolute',
      bottom: 0,
      left: 0,
      width: '0',
      height: '2px',
      background: '#64ffda',
      transition: 'width 0.3s ease',
      boxShadow: '0 0 5px #64ffda'
    },
    menuToggle: {
      display: 'none',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      width: '30px',
      height: '30px',
      background: 'transparent',
      border: 'none',
      cursor: 'pointer',
      padding: 0
    },
    menuBar: {
      width: '25px',
      height: '3px',
      background: '#64ffda',
      margin: '2px 0',
      transition: 'all 0.3s ease',
      borderRadius: '2px'
    }
  };

  // For mobile responsiveness
  const mediaQuery = window.matchMedia('(max-width: 768px)');
  const [isMobile, setIsMobile] = useState(mediaQuery.matches);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(mediaQuery.matches);
    };

    mediaQuery.addEventListener('change', handleResize);
    return () => mediaQuery.removeEventListener('change', handleResize);
  }, [mediaQuery]);

  return (
    <nav style={styles.navbar}>
      <div style={styles.container}>
        <a href="#home" style={styles.brand}>ISMAIL OUMAI</a>
        
        {isMobile ? (
          <>
            <button 
              style={styles.menuToggle}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <div style={{...styles.menuBar, transform: isMenuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none'}}></div>
              <div style={{...styles.menuBar, opacity: isMenuOpen ? 0 : 1}}></div>
              <div style={{...styles.menuBar, transform: isMenuOpen ? 'rotate(-45deg) translate(7px, -6px)' : 'none'}}></div>
            </button>
            
            {isMenuOpen && (
              <ul style={{
                ...styles.navList, 
                flexDirection: 'column',
                position: 'absolute', 
                top: '100%',
                left: 0,
                right: 0,
                background: 'rgba(10, 25, 47, 0.95)',
                backdropFilter: 'blur(10px)',
                padding: '20px',
                gap: '20px'
              }}>
                {['About', 'Skills', 'Projects', 'Music', 'Contact'].map((item) => (
                  <li key={item} style={styles.navItem}>
                    <a 
                      href={`#${item.toLowerCase()}`} 
                      style={styles.navLink}
                      onClick={() => setIsMenuOpen(false)}
                      onMouseEnter={(e) => {
                        e.target.style.color = '#64ffda';
                        const afterElement = e.target.querySelector('span');
                        if (afterElement) afterElement.style.width = '100%';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.color = '#ccd6f6';
                        const afterElement = e.target.querySelector('span');
                        if (afterElement) afterElement.style.width = '0';
                      }}
                    >
                      {item}
                      <span style={styles.navLinkAfter}></span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </>
        ) : (
          <ul style={styles.navList}>
            {['About', 'Skills', 'Projects', 'Music', 'Contact'].map((item) => (
              <li key={item} style={styles.navItem}>
                <a 
                  href={`#${item.toLowerCase()}`} 
                  style={styles.navLink}
                  onMouseEnter={(e) => {
                    e.target.style.color = '#64ffda';
                    const afterElement = e.target.querySelector('span');
                    if (afterElement) afterElement.style.width = '100%';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.color = '#ccd6f6';
                    const afterElement = e.target.querySelector('span');
                    if (afterElement) afterElement.style.width = '0';
                  }}
                >
                  {item}
                  <span style={styles.navLinkAfter}></span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </nav>
  );
}

export default Navbar;