import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import magicalBookImage from '@/assets/magical-book.jpg';

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen = ({ onComplete }: LoadingScreenProps) => {
  const [stage, setStage] = useState<'floating' | 'opening' | 'showing' | 'closing'>('floating');

  useEffect(() => {
    const timer1 = setTimeout(() => setStage('opening'), 1500);
    const timer2 = setTimeout(() => setStage('showing'), 2500);
    const timer3 = setTimeout(() => setStage('closing'), 5000);
    const timer4 = setTimeout(() => onComplete(), 6000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, [onComplete]);

  const MagicalParticles = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-magical-gold rounded-full"
          initial={{ 
            x: Math.random() * window.innerWidth,
            y: window.innerHeight + 20,
            scale: 0 
          }}
          animate={{ 
            y: -20,
            scale: [0, 1, 0],
            opacity: [0, 1, 0]
          }}
          transition={{
            duration: 3,
            delay: Math.random() * 2,
            repeat: Infinity,
            ease: "easeOut"
          }}
        />
      ))}
    </div>
  );

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center"
        style={{
          background: `
            radial-gradient(circle at 30% 40%, rgba(0, 0, 0, 0.95) 0%, rgba(0, 0, 0, 0.8) 60%),
            radial-gradient(circle at 70% 60%, rgba(45, 55, 120, 0.3) 0%, transparent 50%),
            linear-gradient(45deg, rgba(198, 168, 42, 0.1) 0%, rgba(45, 55, 120, 0.1) 100%)
          `
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Enhanced candlelight flicker effect */}
        <motion.div 
          className="absolute inset-0 bg-gradient-to-r from-transparent via-magical-gold/8 to-transparent"
          animate={{
            opacity: [0.3, 0.7, 0.4, 0.8, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        <MagicalParticles />

        <div className="relative">
          {/* Magical Book */}
          <motion.div
            className="relative"
            initial={{ y: 50, opacity: 0, scale: 0.8 }}
            animate={{ 
              y: stage === 'floating' ? [-5, 5, -5] : 0,
              opacity: 1,
              scale: stage === 'opening' ? 1.1 : 1,
              rotateY: stage === 'opening' ? -15 : 0
            }}
            transition={{
              y: { duration: 3, repeat: Infinity, ease: "easeInOut" },
              scale: { duration: 0.5 },
              rotateY: { duration: 0.8 }
            }}
          >
            <motion.img 
              src={magicalBookImage} 
              alt="Magical Book"
              className="w-64 h-64 object-cover rounded-lg shadow-2xl"
              animate={{
                boxShadow: [
                  "0 0 20px rgba(198, 168, 42, 0.3)",
                  "0 0 40px rgba(198, 168, 42, 0.6)", 
                  "0 0 20px rgba(198, 168, 42, 0.3)"
                ]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            
            {/* Enhanced golden glow effect */}
            <motion.div 
              className="absolute inset-0 bg-gradient-to-br from-magical-gold/20 via-magical-gold/10 to-transparent rounded-lg"
              animate={{
                opacity: [0.2, 0.5, 0.2],
                scale: [1, 1.05, 1]
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </motion.div>

          {/* Book Pages Content */}
          <AnimatePresence>
            {(stage === 'showing' || stage === 'closing') && (
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.6 }}
              >
                <motion.div 
                  className="text-center bg-gradient-to-br from-parchment/95 to-parchment-aged/90 p-8 rounded-lg border-2 border-magical-gold/50 backdrop-blur-sm shadow-2xl"
                  animate={{
                    borderColor: [
                      "rgba(198, 168, 42, 0.3)",
                      "rgba(198, 168, 42, 0.7)",
                      "rgba(198, 168, 42, 0.3)"
                    ]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <motion.h1
                    className="text-4xl font-magical text-magical-gold mb-2 drop-shadow-lg"
                    initial={{ y: 30, opacity: 0, scale: 0.8 }}
                    animate={{ y: 0, opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                    style={{
                      textShadow: "0 0 20px rgba(198, 168, 42, 0.5)"
                    }}
                  >
                    🪙 Gringotts
                  </motion.h1>
                  <motion.h2
                    className="text-2xl font-magical bg-gradient-to-r from-magical-navy to-magical-navy-deep bg-clip-text text-transparent"
                    initial={{ y: 30, opacity: 0, scale: 0.8 }}
                    animate={{ y: 0, opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
                  >
                    Innovation Vault
                  </motion.h2>
                  <motion.p
                    className="text-sm text-magical-gold/80 mt-3 italic font-medium"
                    initial={{ y: 30, opacity: 0, scale: 0.8 }}
                    animate={{ y: 0, opacity: 1, scale: 1 }}
                    transition={{ delay: 0.7, type: "spring", stiffness: 200 }}
                  >
                    Where Genius Dares and Magic Decides
                  </motion.p>
                  
                  {/* Loading indicator */}
                  <motion.div 
                    className="flex justify-center mt-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                  >
                    <div className="flex space-x-1">
                      {[...Array(3)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="w-2 h-2 bg-magical-gold rounded-full"
                          animate={{
                            scale: [1, 1.5, 1],
                            opacity: [0.3, 1, 0.3]
                          }}
                          transition={{
                            duration: 1.5,
                            delay: i * 0.2,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                        />
                      ))}
                    </div>
                  </motion.div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Sparkle effects */}
          {stage === 'opening' && (
            <div className="absolute inset-0 pointer-events-none">
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 bg-magical-gold-glow rounded-full"
                  style={{
                    left: `${20 + (i * 10)}%`,
                    top: `${30 + (i % 3) * 20}%`
                  }}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ 
                    scale: [0, 1, 0],
                    opacity: [0, 1, 0]
                  }}
                  transition={{
                    duration: 1,
                    delay: i * 0.1,
                    ease: "easeOut"
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};