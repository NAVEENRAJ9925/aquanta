import React from 'react';
import { motion } from 'framer-motion';

const WaterBackground = () => {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden">
      {/* Animated gradient background */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            'radial-gradient(circle at 20% 50%, #0B1426 0%, #1E3A8A 35%, transparent 70%), radial-gradient(circle at 80% 20%, #3B82F6 0%, #06B6D4 35%, transparent 70%), radial-gradient(circle at 40% 80%, #1E40AF 0%, #3730A3 35%, transparent 70%)',
            'radial-gradient(circle at 80% 30%, #0B1426 0%, #1E3A8A 35%, transparent 70%), radial-gradient(circle at 20% 70%, #3B82F6 0%, #06B6D4 35%, transparent 70%), radial-gradient(circle at 60% 20%, #1E40AF 0%, #3730A3 35%, transparent 70%)',
            'radial-gradient(circle at 40% 80%, #0B1426 0%, #1E3A8A 35%, transparent 70%), radial-gradient(circle at 60% 10%, #3B82F6 0%, #06B6D4 35%, transparent 70%), radial-gradient(circle at 20% 40%, #1E40AF 0%, #3730A3 35%, transparent 70%)'
          ]
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
      />

      {/* Floating bubbles with various sizes and speeds */}
      {[...Array(25)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: Math.random() * 80 + 20,
            height: Math.random() * 80 + 20,
            left: Math.random() * 100 + '%',
            background: `linear-gradient(135deg, rgba(103, 232, 249, ${0.1 + Math.random() * 0.3}), rgba(6, 182, 212, ${0.1 + Math.random() * 0.2}))`,
            filter: 'blur(1px)',
          }}
          animate={{
            y: [-50, -window.innerHeight - 100],
            x: [0, Math.random() * 200 - 100],
            scale: [0.5, 1.2, 0.8],
            opacity: [0, 0.7, 0],
            rotate: [0, 360],
          }}
          transition={{
            duration: Math.random() * 15 + 10,
            repeat: Infinity,
            delay: Math.random() * 10,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Liquid flow effects */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={`flow-${i}`}
          className="absolute"
          style={{
            width: 300,
            height: 4,
            background: 'linear-gradient(90deg, transparent, rgba(103, 232, 249, 0.6), rgba(6, 182, 212, 0.8), rgba(67, 56, 202, 0.6), transparent)',
            top: Math.random() * 100 + '%',
            borderRadius: '50px',
            filter: 'blur(2px)',
          }}
          animate={{
            x: [-350, window.innerWidth + 350],
            rotate: [0, 720],
            scaleY: [1, 1.5, 1],
          }}
          transition={{
            duration: Math.random() * 8 + 6,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "linear",
          }}
        />
      ))}

      {/* Wave layers at bottom */}
      <div className="absolute bottom-0 left-0 w-full h-40 overflow-hidden">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={`wave-${i}`}
            className="absolute inset-0"
            style={{
              background: `linear-gradient(to top, rgba(6, 182, 212, ${0.2 - i * 0.05}), transparent)`,
              transformOrigin: 'bottom',
            }}
            animate={{
              clipPath: [
                'polygon(0% 60%, 10% 65%, 20% 63%, 30% 68%, 40% 66%, 50% 70%, 60% 68%, 70% 72%, 80% 69%, 90% 74%, 100% 71%, 100% 100%, 0% 100%)',
                'polygon(0% 70%, 10% 68%, 20% 72%, 30% 70%, 40% 75%, 50% 72%, 60% 77%, 70% 75%, 80% 78%, 90% 76%, 100% 80%, 100% 100%, 0% 100%)',
                'polygon(0% 65%, 10% 70%, 20% 68%, 30% 72%, 40% 69%, 50% 74%, 60% 71%, 70% 76%, 80% 73%, 90% 78%, 100% 75%, 100% 100%, 0% 100%)',
              ]
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 1.5,
            }}
          />
        ))}
      </div>

      {/* Ripple effects */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={`ripple-${i}`}
          className="absolute rounded-full border-2"
          style={{
            width: 100,
            height: 100,
            left: Math.random() * 100 + '%',
            top: Math.random() * 100 + '%',
            borderColor: `rgba(103, 232, 249, ${0.3 - i * 0.05})`,
            borderWidth: 2,
          }}
          animate={{
            scale: [0, 4],
            opacity: [0.8, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            delay: Math.random() * 6,
            ease: "easeOut",
          }}
        />
      ))}

      {/* Floating water droplets */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={`droplet-${i}`}
          className="absolute"
          style={{
            width: 12,
            height: 15,
            left: Math.random() * 100 + '%',
            top: Math.random() * 100 + '%',
            background: 'linear-gradient(135deg, rgba(103, 232, 249, 0.8), rgba(6, 182, 212, 0.9))',
            borderRadius: '50% 50% 50% 0',
            filter: 'drop-shadow(0 4px 8px rgba(6, 182, 212, 0.3))',
          }}
          animate={{
            y: [0, -30, 0],
            rotate: [0, 360],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: Math.random() * 4 + 3,
            repeat: Infinity,
            delay: Math.random() * 3,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Shimmer overlay */}
      <motion.div
        className="absolute inset-0 opacity-20"
        style={{
          background: 'linear-gradient(45deg, transparent 30%, rgba(103, 232, 249, 0.3) 50%, transparent 70%)',
          backgroundSize: '200% 200%',
        }}
        animate={{
          backgroundPosition: ['0% 0%', '200% 200%'],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "linear",
        }}
      />
    </div>
  );
};

export default WaterBackground;