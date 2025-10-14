// components/Contact.js
import React, { useState, useEffect } from 'react';
import { FaGithub, FaLinkedin, FaSoundcloud } from 'react-icons/fa';

const Contact = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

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
    subtitle: {
      fontSize: '1.5rem',
      fontWeight: '400',
      textAlign: 'center',
      marginBottom: '60px',
      opacity: 0.9,
      animation: 'fadeInUp 1s ease-out 0.2s both',
      color: '#8892b0'
    },
    contactContainer: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '40px',
      marginTop: '40px'
    },
    contactInfo: {
      background: 'rgba(17, 34, 64, 0.7)',
      backdropFilter: 'blur(20px)',
      borderRadius: '20px',
      padding: '40px',
      border: '1px solid rgba(100, 255, 218, 0.2)',
      animation: 'fadeInUp 1s ease-out 0.4s both'
    },
    contactForm: {
      background: 'rgba(17, 34, 64, 0.7)',
      backdropFilter: 'blur(20px)',
      borderRadius: '20px',
      padding: '40px',
      border: '1px solid rgba(100, 255, 218, 0.2)',
      animation: 'fadeInUp 1s ease-out 0.6s both'
    },
    infoTitle: {
      fontSize: '1.8rem',
      fontWeight: '700',
      marginBottom: '30px',
      color: '#ccd6f6'
    },
    infoItem: {
      display: 'flex',
      alignItems: 'center',
      marginBottom: '25px',
      fontSize: '1.1rem'
    },
    infoIcon: {
      fontSize: '1.5rem',
      marginRight: '15px',
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      background: 'rgba(100, 255, 218, 0.1)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#64ffda'
    },
    formGroup: {
      marginBottom: '25px'
    },
    formLabel: {
      display: 'block',
      marginBottom: '10px',
      fontSize: '1.1rem',
      fontWeight: '500',
      color: '#ccd6f6'
    },
    formInput: {
      width: '100%',
      padding: '15px',
      borderRadius: '10px',
      border: '1px solid rgba(100, 255, 218, 0.2)',
      background: 'rgba(100, 255, 218, 0.05)',
      color: '#ccd6f6',
      fontSize: '1rem',
      backdropFilter: 'blur(10px)',
      transition: 'all 0.3s ease'
    },
    formTextarea: {
      width: '100%',
      padding: '15px',
      borderRadius: '10px',
      border: '1px solid rgba(100, 255, 218, 0.2)',
      background: 'rgba(100, 255, 218, 0.05)',
      color: '#ccd6f6',
      fontSize: '1rem',
      minHeight: '150px',
      resize: 'vertical',
      backdropFilter: 'blur(10px)',
      transition: 'all 0.3s ease'
    },
    submitButton: {
      padding: '15px 40px',
      borderRadius: '4px',
      border: '1px solid #64ffda',
      fontSize: '18px',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      background: 'transparent',
      color: '#64ffda',
      display: 'inline-block',
      width: '100%',
      textTransform: 'uppercase',
      letterSpacing: '1px'
    },
    successMessage: {
      background: 'rgba(100, 255, 218, 0.1)',
      backdropFilter: 'blur(10px)',
      padding: '20px',
      borderRadius: '10px',
      textAlign: 'center',
      marginTop: '20px',
      border: '1px solid rgba(100, 255, 218, 0.2)',
      color: '#64ffda'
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
      
      input::placeholder, textarea::placeholder {
        color: rgba(136, 146, 176, 0.7);
      }
      
      input:focus, textarea:focus {
        outline: none;
        border-color: rgba(100, 255, 218, 0.4);
        background: rgba(100, 255, 218, 0.1);
        box-shadow: 0 0 10px rgba(100, 255, 218, 0.2);
      }
    `;
    document.head.appendChild(styleSheet);
    return () => document.head.removeChild(styleSheet);
  }, []);

  return (
    <section id="contact" style={styles.container}>
      <div style={styles.backgroundPattern}></div>
      
      <div style={styles.content}>
        <h2 style={styles.title}>Get In Touch</h2>
        <p style={styles.subtitle}>Feel free to reach out to me for any inquiries or collaborations.</p>
        
        <div style={styles.contactContainer}>
          <div style={styles.contactInfo}>
            <h3 style={styles.infoTitle}>Contact Information</h3>
            
            <div style={styles.infoItem}>
              <div style={styles.infoIcon}>📧</div>
              <div>
                <div style={{fontWeight: '600', color: '#ccd6f6'}}>Email</div>
                <div style={{color: '#8892b0'}}>ismilgame@gmail.com</div>
              </div>
            </div>
            
            <div style={styles.infoItem}>
              <div style={styles.infoIcon}>📱</div>
              <div>
                <div style={{fontWeight: '600', color: '#ccd6f6'}}>Phone</div>
                <div style={{color: '#8892b0'}}>+(212) 770-42-92-27</div>
              </div>
            </div>
            
            <div style={styles.infoItem}>
              <div style={styles.infoIcon}>📍</div>
              <div>
                <div style={{fontWeight: '600', color: '#ccd6f6'}}>Location</div>
                <div style={{color: '#8892b0'}}>Morocco</div>
              </div>
            </div>
            
            <div style={{marginTop: '40px'}}>
              <h4 style={{marginBottom: '20px', fontSize: '1.3rem', color: '#ccd6f6'}}>Follow Me</h4>
              <div style={{display: 'flex', gap: '15px'}}>
                <a href="https://github.com/1smA1loumA1" target="_blank" rel="noopener noreferrer" style={styles.socialIcon}
                  onMouseEnter={(e) => e.target.style.background = 'rgba(100, 255, 218, 0.2)'}
                  onMouseLeave={(e) => e.target.style.background = 'rgba(100, 255, 218, 0.1)'}>
                  <FaGithub size={20} />
                </a>
                <a href="https://www.linkedin.com/in/ismail-oumai-53b072385" target="_blank" rel="noopener noreferrer" style={styles.socialIcon}
                  onMouseEnter={(e) => e.target.style.background = 'rgba(100, 255, 218, 0.2)'}
                  onMouseLeave={(e) => e.target.style.background = 'rgba(100, 255, 218, 0.1)'}>
                  <FaLinkedin size={20} />
                </a>
                <a href="https://soundcloud.com/ismail-oumai" target="_blank" rel="noopener noreferrer" style={styles.socialIcon}
                  onMouseEnter={(e) => e.target.style.background = 'rgba(100, 255, 218, 0.2)'}
                  onMouseLeave={(e) => e.target.style.background = 'rgba(100, 255, 218, 0.1)'}>
                  <FaSoundcloud size={20} />
                </a>
              </div>
            </div>
          </div>
          
          <div style={styles.contactForm}>
            <h3 style={styles.infoTitle}>Send Me a Message</h3>
            
            <form onSubmit={handleSubmit}>
              <div style={styles.formGroup}>
                <label style={styles.formLabel}>Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  style={styles.formInput}
                  placeholder="Your name"
                  required
                />
              </div>
              
              <div style={styles.formGroup}>
                <label style={styles.formLabel}>Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  style={styles.formInput}
                  placeholder="Your email address"
                  required
                />
              </div>
              
              <div style={styles.formGroup}>
                <label style={styles.formLabel}>Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  style={styles.formTextarea}
                  placeholder="Your message"
                  required
                ></textarea>
              </div>
              
              <button 
                type="submit" 
                style={styles.submitButton}
                onMouseEnter={(e) => e.target.style.background = 'rgba(100, 255, 218, 0.1)'}
                onMouseLeave={(e) => e.target.style.background = 'transparent'}
              >
                Send Message
              </button>
            </form>
            
            {isSubmitted && (
              <div style={styles.successMessage}>
                Thank you for your message! I'll get back to you soon.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;