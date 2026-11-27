"use client";

import { motion } from 'framer-motion';

export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
      {/* Heavy Blurred Blobs */}
      <motion.div 
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.08, 0.12, 0.08],
          x: [0, 50, 0],
          y: [0, -50, 0],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-(--animated-bg-color) blur-[100px] mix-blend-screen animate-blob"
            />
            <motion.div 
              animate={{
                x: [0, -30, 0],
                y: [0, 50, 0],
              }}
              transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
              className="absolute top-[20%] right-[-5%] w-[35%] h-[35%] rounded-full bg-(--animated-bg-color) blur-[80px] mix-blend-screen animate-blob animation-delay-2000"
            />
            <motion.div 
              animate={{
                x: [0, 40, 0],
                y: [0, -40, 0],
              }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="absolute bottom-[-10%] left-[20%] w-[30%] h-[30%] rounded-full bg-(--animated-bg-color) blur-[120px] mix-blend-screen animate-blob animation-delay-4000"
            />

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(var(--primary-subtle)_1px,transparent_1px),linear-gradient(90deg,var(--primary-subtle)_1px,transparent_1px)] bg-size-[70px_70px] mask-[radial-gradient(ellipse_at_center,black_40%,transparent_100%)]"></div>
     
    </div>
  );
}
