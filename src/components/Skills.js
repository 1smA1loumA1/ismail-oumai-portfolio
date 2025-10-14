// components/Skills.js
import React, { useState, useEffect } from 'react';
import { FaJs, FaPython, FaReact, FaNodeJs, FaGitAlt, FaDocker, FaCode, FaMusic } from 'react-icons/fa';
import { DiMongodb, DiPostgresql, DiMysql } from 'react-icons/di';
import { GiGuitarHead, GiPianoKeys, GiDrumKit, GiMicrophone, GiSoundWaves } from 'react-icons/gi';
import { SiApple } from 'react-icons/si';

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('developer');
  const [animatedSkills, setAnimatedSkills] = useState([]);

  const developerSkills = [
    { name: 'JavaScript', icon: <FaJs />, level: 90, color: '#f7df1e' },
    { name: 'Python', icon: <FaPython />, level: 85, color: '#3776ab' },
    { name: 'React', icon: <FaReact />, level: 88, color: '#61dafb' },
    { name: 'Node.js', icon: <FaNodeJs />, level: 82, color: '#339933' },
    { name: 'MongoDB', icon: <DiMongodb />, level: 80, color: '#47a248' },
    { name: 'PostgreSQL', icon: <DiPostgresql />, level: 75, color: '#336791' },
    { name: 'MySQL', icon: <DiMysql />, level: 78, color: '#4479a1' },
    { name: 'Git', icon: <FaGitAlt />, level: 85, color: '#f05032' },
    { name: 'Docker', icon: <FaDocker />, level: 70, color: '#2496ed' }
  ];

  const musicSkills = [
    { name: 'FL Studio', icon: <GiSoundWaves />, level: 100, color: '#ff3366' },
    { name: 'Drums', icon: <GiDrumKit />, level: 100, color: '#45b7d1' },
    { name: 'Piano', icon: <GiPianoKeys />, level: 95, color: '#ff6b6b' },
    { name: 'Guitar', icon: <GiGuitarHead />, level: 88, color: '#4ecdc4' },
    { name: 'Mastering', icon: <FaMusic />, level: 70, color: '#ffd93d' },
    { name: 'Ableton Live', icon: <GiSoundWaves />, level: 60, color: '#ff9500' },
    { name: 'Mixing', icon: <GiMicrophone />, level: 50, color: '#a8e6cf' },
    { name: 'Logic Pro', icon: <SiApple />, level: 50, color: '#007aff' }
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedSkills(activeCategory === 'developer' ? developerSkills : musicSkills);
    }, 100);
    return () => clearTimeout(timer);
  }, [activeCategory]);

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
      padding: '0 20px'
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
      textShadow: '0 4px 20px rgba(0,0,0,0.3)'
    },
    categorySelector: {
      display: 'flex',
      justifyContent: 'center',
      marginBottom: '60px',
      gap: '20px'
    },
    categoryButton: {
      padding: '15px 40px',
      borderRadius: '4px',
      border: '1px solid #64ffda',
      fontSize: '18px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      backdropFilter: 'blur(10px)',
      background: 'transparent',
      color: '#64ffda',
      textTransform: 'uppercase',
      letterSpacing: '1px'
    },
    activeButton: {
      background: 'rgba(100, 255, 218, 0.1)',
      color: '#64ffda',
      boxShadow: '0 8px 25px rgba(0,0,0,0.3)',
      transform: 'translateY(-2px)'
    },
    inactiveButton: {
      background: 'transparent',
      color: 'rgba(100, 255, 218, 0.7)'
    },
    skillsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '30px',
      padding: '0 20px'
    },
    skillCard: {
      background: 'rgba(17, 34, 64, 0.7)',
      backdropFilter: 'blur(20px)',
      borderRadius: '20px',
      padding: '30px',
      border: '1px solid rgba(100, 255, 218, 0.2)',
      transition: 'all 0.3s ease',
      position: 'relative',
      overflow: 'hidden'
    },
    skillHeader: {
      display: 'flex',
      alignItems: 'center',
      marginBottom: '15px',
      gap: '15px'
    },
    skillIcon: {
      fontSize: '2.5rem',
      padding: '15px',
      borderRadius: '15px',
      background: 'rgba(100, 255, 218, 0.1)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minWidth: '60px',
      minHeight: '60px'
    },
    skillInfo: {
      flex: 1
    },
    skillName: {
      fontSize: '1.4rem',
      fontWeight: '700',
      color: '#ccd6f6',
      margin: '0 0 5px 0'
    },
    skillLevel: {
      fontSize: '0.9rem',
      color: '#8892b0',
      margin: '0'
    },
    progressBar: {
      height: '8px',
      background: 'rgba(100, 255, 218, 0.2)',
      borderRadius: '10px',
      overflow: 'hidden',
      position: 'relative'
    },
    progressFill: {
      height: '100%',
      borderRadius: '10px',
      transition: 'width 1.5s ease-in-out',
      background: 'linear-gradient(90deg, #64ffda, #52e0c4)'
    },
    categoryTitle: {
      fontSize: '2.5rem',
      fontWeight: '700',
      textAlign: 'center',
      marginBottom: '40px',
      color: '#ccd6f6',
      textShadow: '0 2px 10px rgba(0,0,0,0.3)'
    }
  };

  const keyframes = `
    @keyframes slideIn {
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

  useEffect(() => {
    const styleSheet = document.createElement("style");
    styleSheet.type = "text/css";
    styleSheet.innerText = keyframes;
    document.head.appendChild(styleSheet);
    return () => document.head.removeChild(styleSheet);
  }, []);

  return (
    <section id="skills" style={styles.container}>
      <div style={styles.backgroundPattern}></div>
      
      <div style={styles.content}>
        <h2 style={styles.title}>My Skills</h2>
        
        <div style={styles.categorySelector}>
          <button
            onClick={() => setActiveCategory('developer')}
            style={{
              ...styles.categoryButton,
              ...(activeCategory === 'developer' ? styles.activeButton : styles.inactiveButton)
            }}
            onMouseEnter={(e) => {
              if (activeCategory !== 'developer') {
                e.target.style.background = 'rgba(100, 255, 218, 0.1)';
              }
            }}
            onMouseLeave={(e) => {
              if (activeCategory !== 'developer') {
                e.target.style.background = 'transparent';
              }
            }}
          >
            <FaCode /> Development
          </button>
          <button
            onClick={() => setActiveCategory('music')}
            style={{
              ...styles.categoryButton,
              ...(activeCategory === 'music' ? styles.activeButton : styles.inactiveButton)
            }}
            onMouseEnter={(e) => {
              if (activeCategory !== 'music') {
                e.target.style.background = 'rgba(100, 255, 218, 0.1)';
              }
            }}
            onMouseLeave={(e) => {
              if (activeCategory !== 'music') {
                e.target.style.background = 'transparent';
              }
            }}
          >
            <FaMusic /> Music Production
          </button>
        </div>

        <h3 style={styles.categoryTitle}>
          {activeCategory === 'developer' ? '💻 Development Skills' : '🎵 Music Production Skills'}
        </h3>

        <div style={styles.skillsGrid}>
          {animatedSkills.map((skill, index) => (
            <div
              key={skill.name}
              style={{
                ...styles.skillCard,
                animation: `slideIn 0.6s ease-out ${index * 0.1}s both`
              }}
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
              <div style={styles.skillHeader}>
                <div style={{...styles.skillIcon, color: skill.color}}>
                  {skill.icon}
                </div>
                <div style={styles.skillInfo}>
                  <h4 style={styles.skillName}>{skill.name}</h4>
                  <p style={styles.skillLevel}>{skill.level}% Proficiency</p>
                </div>
              </div>
              
              <div style={styles.progressBar}>
                <div
                  style={{
                    ...styles.progressFill,
                    width: `${skill.level}%`,
                    background: `linear-gradient(90deg, ${skill.color}, ${skill.color}aa)`
                  }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;