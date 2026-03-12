/**
 * Waveform Animation Component
 * 
 * Displays an animated waveform for speaking state
 */

import { motion } from 'framer-motion';

export function WaveformAnimation() {
  const bars = Array.from({ length: 5 }, (_, i) => i);

  return (
    <div className="waveform-container">
      {bars.map((i) => (
        <motion.div
          key={i}
          className="waveform-bar"
          animate={{
            scaleY: [1, 2, 0.5, 1.8, 1],
          }}
          transition={{
            duration: 0.8,
            repeat: Infinity,
            delay: i * 0.1,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
