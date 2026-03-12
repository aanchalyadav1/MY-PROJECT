/**
 * AuraFit Logo Component
 * 
 * Professional logo with circular health ring and pulse wave
 */

import { motion } from 'framer-motion';

interface LogoProps {
  size?: 'small' | 'medium' | 'large';
  showText?: boolean;
}

export function AuraFitLogo({ size = 'medium', showText = true }: LogoProps) {
  const dimensions = {
    small: { icon: 32, text: 18 },
    medium: { icon: 40, text: 22 },
    large: { icon: 56, text: 28 },
  };

  const dim = dimensions[size];

  return (
    <div className="aurafit-logo" style={{ gap: size === 'small' ? '8px' : '12px' }}>
      <motion.svg 
        width={dim.icon} 
        height={dim.icon} 
        viewBox="0 0 100 100"
        className="logo-icon"
        animate={{ 
          rotate: [0, 360],
        }}
        transition={{ 
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
      >
        {/* Outer health ring */}
        <motion.circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          stroke="url(#gradient1)"
          strokeWidth="3"
          strokeDasharray="283"
          strokeDashoffset="70"
          initial={{ strokeDashoffset: 283 }}
          animate={{ strokeDashoffset: 70 }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />
        
        {/* Inner ring */}
        <circle
          cx="50"
          cy="50"
          r="35"
          fill="none"
          stroke="url(#gradient2)"
          strokeWidth="2"
          opacity="0.6"
        />
        
        {/* Pulse wave */}
        <motion.path
          d="M 25 50 L 35 50 L 40 35 L 45 65 L 50 40 L 55 55 L 60 50 L 75 50"
          fill="none"
          stroke="url(#gradient3)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={{
            d: [
              "M 25 50 L 35 50 L 40 35 L 45 65 L 50 40 L 55 55 L 60 50 L 75 50",
              "M 25 50 L 35 50 L 40 40 L 45 60 L 50 35 L 55 60 L 60 50 L 75 50",
              "M 25 50 L 35 50 L 40 35 L 45 65 L 50 40 L 55 55 L 60 50 L 75 50",
            ]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        {/* Center dot */}
        <motion.circle
          cx="50"
          cy="50"
          r="4"
          fill="url(#gradient4)"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [1, 0.7, 1]
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        {/* Gradients */}
        <defs>
          <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4F46E5" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>
          <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#14B8A6" />
          </linearGradient>
          <linearGradient id="gradient3" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#4F46E5" />
            <stop offset="50%" stopColor="#06B6D4" />
            <stop offset="100%" stopColor="#4F46E5" />
          </linearGradient>
          <linearGradient id="gradient4" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06B6D4" />
            <stop offset="100%" stopColor="#4F46E5" />
          </linearGradient>
        </defs>
      </motion.svg>
      
      {showText && (
        <span className="logo-text" style={{ fontSize: `${dim.text}px` }}>
          AuraFit
        </span>
      )}
    </div>
  );
}
