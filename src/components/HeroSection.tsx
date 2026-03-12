/**
 * Hero Section Component
 * 
 * Professional hero banner with animated wellness visuals
 */

import { motion } from 'framer-motion';

export function HeroSection() {
  return (
    <div className="hero-section-pro">
      {/* Animated background orbs */}
      <motion.div 
        className="hero-orb hero-orb-1"
        animate={{ 
          x: [0, 30, 0],
          y: [0, -20, 0],
          scale: [1, 1.1, 1]
        }}
        transition={{ 
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div 
        className="hero-orb hero-orb-2"
        animate={{ 
          x: [0, -25, 0],
          y: [0, 25, 0],
          scale: [1, 1.15, 1]
        }}
        transition={{ 
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
      />
      
      <div className="hero-content">
        {/* Animated icon cluster */}
        <div className="hero-icons">
          <motion.div 
            className="hero-wellness-icon"
            animate={{ 
              y: [0, -10, 0],
              rotate: [0, 5, 0]
            }}
            transition={{ 
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            💪
          </motion.div>
          <motion.div 
            className="hero-wellness-icon hero-icon-center"
            animate={{ 
              scale: [1, 1.15, 1],
              rotate: [0, 180, 360]
            }}
            transition={{ 
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            ✨
          </motion.div>
          <motion.div 
            className="hero-wellness-icon"
            animate={{ 
              y: [0, -10, 0],
              rotate: [0, -5, 0]
            }}
            transition={{ 
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5
            }}
          >
            🧘
          </motion.div>
        </div>

        <motion.h1 
          className="hero-title-pro"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          AuraFit
        </motion.h1>
        
        <motion.p 
          className="hero-tagline-pro"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          Your Private AI Wellness Companion
        </motion.p>
        
        <motion.div 
          className="hero-features-pro"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
        >
          <div className="hero-badge-pro">
            <span className="badge-icon">🔒</span>
            <span>100% Private</span>
          </div>
          <div className="hero-badge-pro">
            <span className="badge-icon">🧠</span>
            <span>On-Device AI</span>
          </div>
          <div className="hero-badge-pro">
            <span className="badge-icon">🎙️</span>
            <span>Voice-Enabled</span>
          </div>
        </motion.div>

        {/* Pulse indicator */}
        <motion.div 
          className="hero-pulse"
          animate={{ 
            scale: [1, 1.5, 1],
            opacity: [0.6, 0, 0.6]
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            ease: "easeOut"
          }}
        />
      </div>
    </div>
  );
}
