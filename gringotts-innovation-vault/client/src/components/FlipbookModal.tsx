import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import magicalBookBg from '@/assets/scroll-open-vertical.jpg';

interface FlipbookModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  pages: {
    title: string;
    content: string;
  }[];
}

export const FlipbookModal = ({ isOpen, onClose, title, pages }: FlipbookModalProps) => {
  const [currentPage, setCurrentPage] = useState(0);
  const [contentHeight, setContentHeight] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (contentRef.current) {
      const height = contentRef.current.scrollHeight;
      setContentHeight(Math.max(400, Math.min(height + 100, 600))); // Min 400px, max 600px
    }
  }, [currentPage, pages]);

  const nextPage = () => {
    if (currentPage < pages.length - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-magical-navy-deep/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal content */}
          <motion.div
            className="relative bg-parchment rounded-lg shadow-mystical max-w-4xl mx-4 overflow-hidden"
            style={{background:"radial-gradient(circle at 15% 85%, hsl(30 100% 70% / 0.1) 0%, transparent 25%), radial-gradient(circle at 85% 15%, hsl(30 100% 70% / 0.08) 0%, transparent 75%), radial-gradient(circle at 50% 50%, hsl(220 70% 8%) 0%, hsl(220 80% 4%) 100%)"}}
            
            initial={{ scale: 0.8, opacity: 0, rotateY: -15 }}
            animate={{ scale: 1, opacity: 1, rotateY: 0 }}
            exit={{ scale: 0.8, opacity: 0, rotateY: 15 }}
            transition={{ type: "spring", duration: 0.5 }}
          >
            {/* Overlay for better text readability */}
            <div className="absolute inset-0 bg-parchment/85 backdrop-blur-sm" />
            {/* Header */}
            <div className="relative flex items-center justify-between p-6 border-b border-magical-gold/30 bg-parchment/60 backdrop-blur-sm" style={{paddingTop:"1rem"}}>
              <h2 className="text-2xl font-magical text-magical-navy drop-shadow-sm">{title}</h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="text-magical-navy hover:bg-magical-gold/20 relative z-10"
              >
                <X className="h-6 w-6" />
              </Button>
            </div>

            {/* Book pages with dynamic height */}
            <div 
              className="relative overflow-hidden"
              style={{ height: `${contentHeight}px` }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPage}
                  className="absolute inset-0 p-8"
                  style={{
                    transformOrigin: "left center",
                    transformStyle: "preserve-3d"
                  }}
                  initial={{ 
                    rotateY: 90,
                    opacity: 0
                  }}
                  animate={{ 
                    rotateY: 0,
                    opacity: 1
                  }}
                  exit={{ 
                    rotateY: -90,
                    opacity: 0
                  }}
                  transition={{ 
                    type: "spring", 
                    stiffness: 200, 
                    damping: 25,
                    duration: 0.6
                  }}
                >
                  <div 
                    ref={contentRef}
                    className="min-h-full bg-gradient-to-br from-parchment/90 to-parchment-aged/90 rounded-lg p-6 shadow-inner border border-magical-gold/30 backdrop-blur-sm"
                    style={{
                      backgroundImage: `url(${magicalBookBg})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      backgroundBlendMode: 'soft-light'
                    }}
                  >
                    <motion.h3 
                      className="text-xl font-magical text-magical-gold mb-4 text-shadow-glow animate-text-glow"
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                    >
                      {pages[currentPage]?.title}
                    </motion.h3>
                    <div className="leading-relaxed">
                      {pages[currentPage]?.content.split('\n').map((paragraph, index) => (
                        <motion.p 
                          key={index} 
                          className="mb-3 text-magical-navy-deep font-medium text-shadow-md"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.3 + (index * 0.1), duration: 0.6 }}
                        >
                          {paragraph}
                        </motion.p>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Realistic page binding shadow */}
              <div className="absolute top-0 left-0 w-4 h-full bg-gradient-to-r from-magical-gold/20 to-transparent pointer-events-none" />
              {/* Page turn effect overlay */}
              <div className="absolute top-0 right-0 w-8 h-full bg-gradient-to-l from-magical-gold/15 to-transparent pointer-events-none shadow-inner" />
            </div>

            {/* Navigation */}
            <div className="relative flex items-center justify-between p-6 border-t border-magical-gold/30 bg-parchment/60 backdrop-blur-sm">
              <Button
                variant="outline"
                onClick={prevPage}
                disabled={currentPage === 0}
                className="border-magical-gold text-magical-navy hover:bg-magical-gold/20 disabled:opacity-50 relative z-10"
              >
                <ChevronLeft className="h-4 w-4 mr-2" />
                Previous
              </Button>
              
              <span className="text-magical-navy font-medium drop-shadow-sm">
                Page {currentPage + 1} of {pages.length}
              </span>
              
              <Button
                variant="outline"
                onClick={nextPage}
                disabled={currentPage === pages.length - 1}
                className="border-magical-gold text-magical-navy hover:bg-magical-gold/20 disabled:opacity-50 relative z-10"
              >
                Next
                <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
            </div>

            {/* Magical sparkle effects */}
            <div className="absolute top-4 right-4 pointer-events-none">
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 bg-magical-gold rounded-full"
                  style={{
                    left: `${i * 8}px`,
                    top: `${i * 8}px`
                  }}
                  animate={{
                    scale: [0, 1, 0],
                    opacity: [0, 1, 0]
                  }}
                  transition={{
                    duration: 2,
                    delay: i * 0.3,
                    repeat: Infinity
                  }}
                />
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};