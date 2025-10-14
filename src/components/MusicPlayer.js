// components/MusicPlayer.js
import React, { useState, useEffect } from 'react';
import { FaPlay, FaPause, FaForward, FaBackward, FaVolumeUp, FaSoundcloud, FaHeart } from 'react-icons/fa';

const playlist = [
  {
    title: 'Binary Soul',
    artist: 'Ismail Oumai',
    duration: '3:45',
    soundcloudUrl: 'https://soundcloud.com/ismail-oumai/8-binary-soul-8',
    albumArt: '/PROFIL.jpg',
    genre: 'Electronic'
  },
  {
    title: 'Oya Rise Up',
    artist: 'Ismail Oumai',
    duration: '4:12',
    soundcloudUrl: 'https://soundcloud.com/ismail-oumai/11-oya-rise-up-11',
    albumArt: '/PROFIL.jpg',
    genre: 'Hip Hop'
  },
  {
    title: 'Horizon',
    artist: 'Ismail Oumai',
    duration: '3:28',
    soundcloudUrl: 'https://soundcloud.com/ismail-oumai/12-horizon-12',
    albumArt: '/PROFIL.jpg',
    genre: 'Ambient'
  }
];

const MusicPlayer = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showPlaylist, setShowPlaylist] = useState(false);
  const [liked, setLiked] = useState(false);
  const [volume, setVolume] = useState(75);

  const currentTrack = playlist[currentTrackIndex];

  const handleNext = () => {
    setCurrentTrackIndex((prevIndex) => (prevIndex + 1) % playlist.length);
    setIsPlaying(false);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prevIndex) => (prevIndex - 1 + playlist.length) % playlist.length);
    setIsPlaying(false);
  };

  const handleTrackClick = (index) => {
    setCurrentTrackIndex(index);
    setShowPlaylist(false);
    setIsPlaying(false);
  };

  const togglePlaylist = () => {
    setShowPlaylist(!showPlaylist);
  };

  const handlePlayPause = () => {
    const iframe = document.querySelector('.soundcloud-player');
    if (iframe) {
      setIsPlaying(!isPlaying);
    }
  };

  const getEmbedUrl = (trackUrl) => {
    return `https://w.soundcloud.com/player/?url=${encodeURIComponent(trackUrl)}&color=%2364ffda&auto_play=false&hide_related=false&show_comments=false&show_user=true&show_reposts=false&show_teaser=false&visual=false`;
  };

  const styles = {
    container: {
      background: 'linear-gradient(135deg, #0a192f 0%, #112240 100%)',
      borderRadius: '24px',
      padding: '0',
      maxWidth: '900px',
      margin: '40px auto',
      boxShadow: '0 25px 50px rgba(0,0,0,0.25)',
      overflow: 'hidden',
      position: 'relative',
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
      border: '1px solid rgba(100, 255, 218, 0.2)'
    },
    backdrop: {
      position: 'absolute',
      top: '0',
      left: '0',
      right: '0',
      bottom: '0',
      backgroundImage: `url(${currentTrack.albumArt})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      filter: 'blur(20px) brightness(0.3)',
      opacity: '0.4'
    },
    content: {
      position: 'relative',
      zIndex: '2',
      background: 'rgba(17, 34, 64, 0.7)',
      backdropFilter: 'blur(20px)',
      border: '1px solid rgba(100, 255, 218, 0.2)',
      borderRadius: '24px',
      padding: '40px'
    },
    header: {
      textAlign: 'center',
      marginBottom: '40px'
    },
    albumArt: {
      width: '200px',
      height: '200px',
      borderRadius: '20px',
      objectFit: 'cover',
      margin: '0 auto 20px',
      display: 'block',
      boxShadow: '0 15px 35px rgba(0,0,0,0.3)',
      border: '3px solid rgba(100, 255, 218, 0.2)'
    },
    trackInfo: {
      color: 'white',
      textAlign: 'center',
      marginBottom: '30px'
    },
    trackTitle: {
      fontSize: '2.5rem',
      fontWeight: '700',
      margin: '0 0 8px 0',
      background: 'linear-gradient(45deg, #ccd6f6, #64ffda)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text'
    },
    trackArtist: {
      fontSize: '1.2rem',
      opacity: '0.9',
      margin: '0 0 5px 0',
      fontWeight: '500',
      color: '#ccd6f6'
    },
    trackGenre: {
      fontSize: '0.9rem',
      opacity: '0.7',
      fontWeight: '400',
      color: '#8892b0'
    },
    controls: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      gap: '25px',
      marginBottom: '30px'
    },
    controlButton: {
      background: 'rgba(100, 255, 218, 0.1)',
      border: '1px solid rgba(100, 255, 218, 0.2)',
      borderRadius: '50%',
      width: '60px',
      height: '60px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#64ffda',
      fontSize: '20px',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      backdropFilter: 'blur(10px)'
    },
    playButton: {
      background: 'linear-gradient(45deg, rgba(100, 255, 218, 0.2), rgba(100, 255, 218, 0.3))',
      width: '80px',
      height: '80px',
      fontSize: '24px',
      boxShadow: '0 8px 25px rgba(100, 255, 218, 0.2)',
      border: '1px solid rgba(100, 255, 218, 0.3)'
    },
    embedContainer: {
      marginBottom: '30px',
      borderRadius: '16px',
      overflow: 'hidden',
      boxShadow: '0 8px 25px rgba(0,0,0,0.3)',
      border: '2px solid rgba(100, 255, 218, 0.2)'
    },
    secondaryControls: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '30px',
      padding: '0 20px'
    },
    volumeControl: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      color: '#ccd6f6'
    },
    volumeSlider: {
      width: '100px',
      height: '4px',
      background: 'rgba(100, 255, 218, 0.2)',
      borderRadius: '2px',
      outline: 'none',
      cursor: 'pointer',
      WebkitAppearance: 'none',
      appearance: 'none'
    },
    actionButtons: {
      display: 'flex',
      gap: '15px'
    },
    actionButton: {
      background: 'rgba(100, 255, 218, 0.1)',
      border: '1px solid rgba(100, 255, 218, 0.2)',
      borderRadius: '12px',
      padding: '12px 20px',
      color: '#64ffda',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      fontSize: '14px',
      fontWeight: '500',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      backdropFilter: 'blur(10px)',
      textDecoration: 'none'
    },
    soundcloudButton: {
      background: 'linear-gradient(45deg, rgba(100, 255, 218, 0.2), rgba(100, 255, 218, 0.3))',
      boxShadow: '0 4px 15px rgba(100, 255, 218, 0.2)'
    },
    playlistToggle: {
      background: 'rgba(100, 255, 218, 0.1)',
      border: '1px solid rgba(100, 255, 218, 0.2)',
      borderRadius: '12px',
      padding: '15px 30px',
      color: '#64ffda',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      fontSize: '16px',
      fontWeight: '600',
      margin: '0 auto',
      display: 'block',
      backdropFilter: 'blur(10px)'
    },
    playlistContainer: {
      marginTop: '30px',
      background: 'rgba(10, 25, 47, 0.5)',
      borderRadius: '16px',
      padding: '20px',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(100, 255, 218, 0.1)'
    },
    playlistItem: {
      display: 'flex',
      alignItems: 'center',
      padding: '15px',
      borderRadius: '12px',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      marginBottom: '8px',
      background: 'rgba(100, 255, 218, 0.05)',
      border: '1px solid rgba(100, 255, 218, 0.1)'
    },
    playlistItemActive: {
      background: 'linear-gradient(45deg, rgba(100, 255, 218, 0.2), rgba(100, 255, 218, 0.3))',
      border: '1px solid rgba(100, 255, 218, 0.3)'
    },
    playlistAlbumArt: {
      width: '50px',
      height: '50px',
      borderRadius: '8px',
      objectFit: 'cover',
      marginRight: '15px',
      border: '1px solid rgba(100, 255, 218, 0.2)'
    },
    playlistTrackInfo: {
      flex: '1',
      color: 'white'
    },
    playlistTrackTitle: {
      fontSize: '16px',
      fontWeight: '600',
      margin: '0 0 4px 0',
      color: '#ccd6f6'
    },
    playlistTrackMeta: {
      fontSize: '14px',
      opacity: '0.7',
      margin: '0',
      color: '#8892b0'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.backdrop}></div>
      
      <div style={styles.content}>
        <div style={styles.header}>
          <img 
            src={currentTrack.albumArt} 
            alt={currentTrack.title}
            style={styles.albumArt}
          />
          
          <div style={styles.trackInfo}>
            <h1 style={styles.trackTitle}>{currentTrack.title}</h1>
            <p style={styles.trackArtist}>{currentTrack.artist}</p>
            <p style={styles.trackGenre}>{currentTrack.genre} • {currentTrack.duration}</p>
          </div>
        </div>

        <div style={styles.controls}>
          <button 
            onClick={handlePrev}
            style={styles.controlButton}
            onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
            onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
          >
            <FaBackward />
          </button>
          
          <div style={{textAlign: 'center'}}>
            <button
              onClick={handlePlayPause}
              style={{...styles.controlButton, ...styles.playButton, marginBottom: '10px'}}
              onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
              onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
            >
              {isPlaying ? <FaPause /> : <FaPlay />}
            </button>
            <p style={{color: '#8892b0', fontSize: '12px', opacity: 0.8, margin: 0}}>
              Click below to play
            </p>
          </div>
          
          <button 
            onClick={handleNext}
            style={styles.controlButton}
            onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
            onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
          >
            <FaForward />
          </button>
        </div>

        {/* Embedded SoundCloud Player */}
        <div style={styles.embedContainer}>
          <iframe
            className="soundcloud-player"
            width="100%"
            height="166"
            scrolling="no"
            frameBorder="no"
            allow="autoplay"
            src={getEmbedUrl(currentTrack.soundcloudUrl)}
            title={`${currentTrack.title} - ${currentTrack.artist}`}
          />
        </div>

        <div style={styles.secondaryControls}>
          <div style={styles.volumeControl}>
            <FaVolumeUp color="#64ffda" />
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={volume}
              onChange={(e) => setVolume(e.target.value)}
              style={styles.volumeSlider}
            />
            <span style={{color: '#8892b0'}}>{volume}%</span>
          </div>
          
          <div style={styles.actionButtons}>
            <button 
              onClick={() => setLiked(!liked)}
              style={{
                ...styles.actionButton,
                ...(liked ? {
                  background: 'rgba(100, 255, 218, 0.2)', 
                  border: '1px solid rgba(100, 255, 218, 0.4)'
                } : {})
              }}
            >
              <FaHeart color={liked ? '#64ffda' : '#8892b0'} /> 
              {liked ? 'Liked' : 'Like'}
            </button>
            
            <a 
              href={currentTrack.soundcloudUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{...styles.actionButton, ...styles.soundcloudButton}}
            >
              <FaSoundcloud /> Open in SoundCloud
            </a>
          </div>
        </div>

        <button 
          onClick={togglePlaylist}
          style={styles.playlistToggle}
          onMouseEnter={(e) => e.target.style.background = 'rgba(100, 255, 218, 0.2)'}
          onMouseLeave={(e) => e.target.style.background = 'rgba(100, 255, 218, 0.1)'}
        >
          {showPlaylist ? 'Hide Playlist' : 'Show Playlist'} ({playlist.length} tracks)
        </button>

        {showPlaylist && (
          <div style={styles.playlistContainer}>
            {playlist.map((track, index) => (
              <div 
                key={index}
                onClick={() => handleTrackClick(index)}
                style={{
                  ...styles.playlistItem,
                  ...(index === currentTrackIndex ? styles.playlistItemActive : {})
                }}
                onMouseEnter={(e) => {
                  if (index !== currentTrackIndex) {
                    e.target.style.background = 'rgba(100, 255, 218, 0.1)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (index !== currentTrackIndex) {
                    e.target.style.background = 'rgba(100, 255, 218, 0.05)';
                  }
                }}
              >
                <img 
                  src={track.albumArt} 
                  alt={track.title}
                  style={styles.playlistAlbumArt}
                />
                <div style={styles.playlistTrackInfo}>
                  <h4 style={styles.playlistTrackTitle}>{track.title}</h4>
                  <p style={styles.playlistTrackMeta}>
                    {track.artist} • {track.genre} • {track.duration}
                  </p>
                </div>
                {index === currentTrackIndex && (
                  <div style={{color: '#64ffda', fontSize: '20px'}}>
                    <FaPlay />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MusicPlayer;