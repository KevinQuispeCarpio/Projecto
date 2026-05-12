'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';
import Image from 'next/image';

interface GalleryProps {
  dict: any;
}

export function Gallery({ dict }: GalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const mockups = [
    {
      title: 'Home de señales',
      description: 'Vista principal con señales activas y acceso rápido',
      image: '/assets/2dc87b9e4b4d3cd1f0db12d12e3bbd40049128c7.png',
    },
    {
      title: 'Listado de señales',
      description: 'Todas las señales de XAUUSD con información detallada',
      image: '/assets/3539c200417ba7380ceb4d3c48a67c5c953763d2.png',
    },
    {
      title: 'Estadísticas completas',
      description: 'Dashboard de performance con métricas y curva de ganancia',
      image: '/assets/b1bbe6dfd0d942688f7b94925d93f0e87c8c380d.png',
    },
  ];

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % mockups.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + mockups.length) % mockups.length);
  };

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        <div className="text-center mb-16">
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-foreground mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {dict.gallery.title}
          </motion.h2>
          <p className="text-xl text-muted-foreground">{dict.gallery.subtitle}</p>
        </div>

        <div className="relative overflow-x-hidden">
          {/* Carousel */}
          <div className="flex items-center justify-center gap-2 md:gap-4 px-2">
            {/* Previous button */}
            <button
              onClick={prevSlide}
              className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 bg-muted border rounded-full flex items-center justify-center hover:bg-muted/80 hover:border-gold/50 transition-all z-20"
            >
              <ChevronLeft className="w-4 h-4 md:w-5 md:h-5 text-foreground" />
            </button>

            {/* Screenshots */}
            <div className="relative w-full max-w-[280px] sm:max-w-md h-[500px] sm:h-[600px]">
              {mockups.map((mockup, index) => (
                <motion.div
                  key={index}
                  className="absolute inset-0 flex items-center justify-center"
                  initial={false}
                  animate={{
                    scale: index === activeIndex ? 1 : 0.85,
                    opacity: index === activeIndex ? 1 : 0,
                    x: (index - activeIndex) * 100,
                    zIndex: index === activeIndex ? 10 : 0,
                  }}
                  transition={{ duration: 0.5 }}
                >
                  <motion.div
                    className="w-full max-w-sm"
                    animate={{
                      y: [0, -15, 0],
                    }}
                    transition={{
                      duration: 8,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    {/* Screenshot with rounded corners and shadow */}
                    <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-slate-800 bg-slate-900">
                      {/* Glow effect */}
                      <div className="absolute inset-0 bg-gradient-to-br from-gold/10 to-transparent pointer-events-none z-10"></div>
                      
                      <Image
                        src={mockup.image}
                        alt={mockup.title}
                        width={400}
                        height={800}
                        className="w-full h-auto relative z-0"
                      />
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>

            {/* Next button */}
            <button
              onClick={nextSlide}
              className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 bg-muted border rounded-full flex items-center justify-center hover:bg-muted/80 hover:border-gold/50 transition-all z-20"
            >
              <ChevronRight className="w-4 h-4 md:w-5 md:h-5 text-foreground" />
            </button>
          </div>

          {/* Info */}
          <motion.div
            key={activeIndex}
            className="text-center mt-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="text-2xl font-bold text-foreground mb-2">{mockups[activeIndex].title}</h3>
            <p className="text-muted-foreground">{mockups[activeIndex].description}</p>
          </motion.div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {mockups.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`h-2 rounded-full transition-all ${
                  index === activeIndex ? 'bg-gold w-8' : 'bg-muted w-2'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
