import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface CarouselCard {
  imageUrl: string;
  category: string;
  onClick?: () => void;
}

interface ThreeDPhotoCarouselProps {
  cards: CarouselCard[];
  autoPlay?: boolean;
  autoPlayInterval?: number;
}

export function ThreeDPhotoCarousel({
  cards,
  autoPlay = true,
  autoPlayInterval = 4000
}: ThreeDPhotoCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    if (!autoPlay || cards.length <= 1) return;

    const timer = setInterval(() => {
      handleNext();
    }, autoPlayInterval);

    return () => clearInterval(timer);
  }, [currentIndex, autoPlay, autoPlayInterval, cards.length]);

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % cards.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length);
  };

  const getCardPosition = (index: number) => {
    const total = cards.length;
    const diff = (index - currentIndex + total) % total;

    if (diff === 0) {
      return { x: 0, z: 0, rotateY: 0, scale: 1, opacity: 1, zIndex: 50 };
    } else if (diff === 1 || diff === -(total - 1)) {
      return { x: 280, z: -170, rotateY: -25, scale: 0.85, opacity: 0.7, zIndex: 40 };
    } else if (diff === total - 1 || diff === -1) {
      return { x: -280, z: -170, rotateY: 25, scale: 0.85, opacity: 0.7, zIndex: 40 };
    } else if (diff === 2 || diff === -(total - 2)) {
      return { x: 490, z: -340, rotateY: -45, scale: 0.7, opacity: 0.4, zIndex: 30 };
    } else if (diff === total - 2 || diff === -2) {
      return { x: -490, z: -340, rotateY: 45, scale: 0.7, opacity: 0.4, zIndex: 30 };
    } else {
      return { x: 0, z: -520, rotateY: 0, scale: 0.5, opacity: 0, zIndex: 10 };
    }
  };

  if (cards.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-xl text-gray-600" style={{ fontFamily: 'Tinos, serif' }}>
          No collections available
        </p>
      </div>
    );
  }

  return (
    <div className="relative w-full py-8 overflow-hidden" style={{ perspective: '1400px', minHeight: '500px', maxWidth: '100%' }}>
      <div className="relative w-full h-[450px] flex items-center justify-center overflow-hidden">
        {cards.map((card, index) => {
          const position = getCardPosition(index);
          const isCenter = index === currentIndex;

          return (
            <motion.div
              key={`${card.category}-${index}`}
              className="absolute cursor-pointer"
              style={{
                zIndex: position.zIndex,
                transformStyle: 'preserve-3d',
              }}
              animate={{
                x: position.x,
                z: position.z,
                rotateY: position.rotateY,
                scale: position.scale,
                opacity: position.opacity,
              }}
              transition={{
                duration: 0.7,
                ease: [0.32, 0.72, 0, 1],
              }}
              onClick={() => {
                if (isCenter && card.onClick) {
                  card.onClick();
                } else if (!isCenter) {
                  const diff = (index - currentIndex + cards.length) % cards.length;
                  if (diff <= cards.length / 2) {
                    setDirection(1);
                  } else {
                    setDirection(-1);
                  }
                  setCurrentIndex(index);
                }
              }}
            >
              <div
                className={`relative rounded-2xl overflow-hidden shadow-2xl transition-all duration-300 ${
                  isCenter ? 'ring-4 ring-gray-900 ring-offset-4' : ''
                }`}
                style={{
                  width: '330px',
                  height: '380px',
                  transformStyle: 'preserve-3d',
                }}
              >
                <img
                  src={card.imageUrl}
                  alt={card.category}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>

                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3
                    className="text-2xl font-bold text-white text-center drop-shadow-lg"
                    style={{
                      fontFamily: 'Volkhov, serif',
                      textShadow: '2px 2px 8px rgba(0, 0, 0, 0.9), 0 0 20px rgba(0, 0, 0, 0.6)',
                    }}
                  >
                    {card.category}
                  </h3>
                </div>

                {isCenter && (
                  <motion.div
                    className="absolute inset-0 pointer-events-none"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="absolute inset-0 ring-2 ring-white/30 rounded-2xl"></div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="flex items-center justify-center gap-3 mt-8">
        <button
          onClick={handlePrev}
          className="bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-full p-2.5 transition-all duration-200 shadow-sm hover:shadow-md"
          aria-label="Previous collection"
        >
          <ChevronLeft size={20} />
        </button>

        <div className="flex gap-2">
          {cards.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setDirection(index > currentIndex ? 1 : -1);
                setCurrentIndex(index);
              }}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? 'bg-gray-900 w-7'
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
              aria-label={`Go to collection ${index + 1}`}
            />
          ))}
        </div>

        <button
          onClick={handleNext}
          className="bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-full p-2.5 transition-all duration-200 shadow-sm hover:shadow-md"
          aria-label="Next collection"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      <div className="text-center mt-4">
        <p
          className="text-base text-gray-600"
          style={{ fontFamily: 'Tinos, serif' }}
        >
          {currentIndex + 1} of {cards.length} - Click center card to explore
        </p>
      </div>
    </div>
  );
}
