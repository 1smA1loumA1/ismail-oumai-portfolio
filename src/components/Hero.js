// components/Hero.js
import React, { useCallback, useState, useEffect, useRef } from 'react';
import Particles from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { FaGithub, FaLinkedin, FaSoundcloud } from 'react-icons/fa';

const Hero = () => {
    const [isLoaded, setIsLoaded] = useState(false);
    const socialIconRefs = useRef([]);
    
    const particlesInit = useCallback(async engine => {
        await loadSlim(engine);
    }, []);

    const particlesLoaded = useCallback(async container => {
        setIsLoaded(true);
    }, []);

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

    useEffect(() => {
        // Add animation styles
        const styleSheet = document.createElement("style");
        styleSheet.type = "text/css";
        styleSheet.innerText = `
            @keyframes heroFadeInUp {
                from {
                    opacity: 0;
                    transform: translateY(40px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            @keyframes heroFloat {
                0% {
                    transform: translateY(0px);
                }
                50% {
                    transform: translateY(-10px);
                }
                100% {
                    transform: translateY(0px);
                }
            }
            
            @keyframes heroPulse {
                0% {
                    box-shadow: 0 0 0 0 rgba(100, 255, 218, 0.4);
                }
                70% {
                    box-shadow: 0 0 0 15px rgba(100, 255, 218, 0);
                }
                to {
                    box-shadow: 0 0 0 0 rgba(100, 255, 218, 0);
                }
            }

            .hero-content {
                position: relative;
                z-index: 10;
                text-align: center;
                color: #e6f1ff;
                padding: 0 20px;
                opacity: 1;
                transform: translateY(0);
                transition: opacity 1s ease, transform 1s ease;
            }

            .hero-profile-pic {
                width: 180px;
                height: 180px;
                border-radius: 50%;
                object-fit: cover;
                border: 4px solid rgba(100, 255, 218, 0.2);
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
                margin-bottom: 30px;
                animation: heroFloat 6s ease-in-out infinite;
            }

            .hero-title {
                font-size: clamp(2.5rem, 5vw, 4.5rem);
                font-weight: 800;
                margin: 0 0 20px 0;
                background: linear-gradient(45deg, #ccd6f6, #64ffda);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                background-clip: text;
                text-shadow: 0 4px 20px rgba(0,0,0,0.3);
                animation: heroFadeInUp 1s ease-out;
                letter-spacing: -1px;
            }

            .hero-subtitle {
                font-size: clamp(1.2rem, 3vw, 1.8rem);
                font-weight: 400;
                margin: 0 0 40px 0;
                opacity: 0.9;
                animation: heroFadeInUp 1s ease-out 0.2s both;
                color: #8892b0;
            }

            .hero-button {
                padding: 15px 40px;
                border-radius: 4px;
                border: 1px solid #64ffda;
                font-size: 18px;
                font-weight: 500;
                cursor: pointer;
                transition: all 0.3s ease;
                background: transparent;
                color: #64ffda;
                animation: heroFadeInUp 1s ease-out 0.4s both, heroPulse 2s infinite;
                text-decoration: none;
                display: inline-block;
                margin: 0 10px 20px 10px;
                text-transform: uppercase;
                letter-spacing: 1px;
            }

            .hero-social-icons {
                display: flex;
                justify-content: center;
                gap: 20px;
                margin-top: 40px;
                animation: heroFadeInUp 1s ease-out 0.6s both;
            }

            .hero-social-icon {
                width: 50px;
                height: 50px;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                background: rgba(100, 255, 218, 0.1);
                backdrop-filter: blur(10px);
                border: 1px solid rgba(100, 255, 218, 0.2);
                color: #64ffda;
                font-size: 1.2rem;
                transition: all 0.3s ease;
                text-decoration: none;
            }

            .hero-scroll-indicator {
                position: absolute;
                bottom: 30px;
                left: 50%;
                transform: translateX(-50%);
                animation: heroFadeInUp 1s ease-out 0.8s both, heroFloat 3s ease-in-out infinite;
                text-align: center;
                z-index: 10;
            }

            .hero-scroll-text {
                color: rgba(204, 214, 246, 0.7);
                margin-bottom: 10px;
                font-size: 0.9rem;
                letter-spacing: 1px;
            }

            .hero-scroll-arrow {
                font-size: 2rem;
                color: rgba(204, 214, 246, 0.7);
            }
        `;
        document.head.appendChild(styleSheet);
        return () => document.head.removeChild(styleSheet);
    }, []);

    return (
        <section id="home" style={{
            background: 'linear-gradient(135deg, #0a192f 0%, #112240 100%)',
            minHeight: '100vh',
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: "'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
        }}>
            <Particles
                id="tsparticles"
                init={particlesInit}
                loaded={particlesLoaded}
                options={{
                    background: {
                        color: {
                            value: "transparent",
                        },
                    },
                    fpsLimit: 60,
                    interactivity: {
                        events: {
                            onHover: {
                                enable: true,
                                mode: "repulse",
                            },
                            resize: true,
                        },
                        modes: {
                            repulse: {
                                distance: 100,
                                duration: 0.4,
                            },
                        },
                    },
                    particles: {
                        color: {
                            value: "#64ffda",
                        },
                        links: {
                            color: "#64ffda",
                            distance: 150,
                            enable: true,
                            opacity: 0.3,
                            width: 1,
                        },
                        move: {
                            direction: "none",
                            enable: true,
                            outModes: {
                                default: "bounce",
                            },
                            random: false,
                            speed: 2,
                            straight: false,
                        },
                        number: {
                            density: {
                                enable: true,
                                area: 800,
                            },
                            value: 80,
                        },
                        opacity: {
                            value: 0.3,
                        },
                        shape: {
                            type: "circle",
                        },
                        size: {
                            value: { min: 1, max: 5 },
                        },
                    },
                    detectRetina: true,
                }}
                style={{ 
                    position: 'absolute', 
                    top: 0, 
                    left: 0, 
                    width: '100%', 
                    height: '100%',
                    zIndex: 1 
                }}
            />
            
            <div className="hero-content">
                <img 
                    src='/PROFIL2.jpg' 
                    alt="Ismail Oumai" 
                    className="hero-profile-pic"
                    onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=200&q=80';
                    }}
                />
                <h1 className="hero-title">ISMAIL OUMAI</h1>
                <p className="hero-subtitle">Full-Stack Developer & Music Producer</p>
                
                <div>
                    <a href="#projects" className="hero-button">View My Work</a>
                    <a href="#contact" className="hero-button" style={{background: 'rgba(100, 255, 218, 0.1)'}}>Contact Me</a>
                </div>
                
                <div className="hero-social-icons">
                    <a 
                        href="https://github.com/1smA1loumA1" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="hero-social-icon"
                        ref={el => socialIconRefs.current[0] = el}
                        onMouseEnter={() => handleMouseEnter(0)}
                        onMouseLeave={() => handleMouseLeave(0)}
                    >
                        <FaGithub size={20} />
                    </a>
                    <a 
                        href="https://www.linkedin.com/in/ismail-oumai-53b072385" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="hero-social-icon"
                        ref={el => socialIconRefs.current[1] = el}
                        onMouseEnter={() => handleMouseEnter(1)}
                        onMouseLeave={() => handleMouseLeave(1)}
                    >
                        <FaLinkedin size={20} />
                    </a>
                    <a 
                        href="https://soundcloud.com/ismail-oumai" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="hero-social-icon"
                        ref={el => socialIconRefs.current[2] = el}
                        onMouseEnter={() => handleMouseEnter(2)}
                        onMouseLeave={() => handleMouseLeave(2)}
                    >
                        <FaSoundcloud size={20} />
                    </a>
                </div>
            </div>
            
            <div className="hero-scroll-indicator">
                <div className="hero-scroll-text">Scroll Down</div>
                <div className="hero-scroll-arrow">⌄</div>
            </div>
        </section>
    );
}

export default Hero;