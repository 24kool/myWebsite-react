'use client';

import React, { useEffect, useState } from 'react';
import { Linkedin, Github } from 'lucide-react';
import { motion } from 'framer-motion';

const HeroSection: React.FC = () => {
  const [currentText, setCurrentText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const typedTexts = [
    'an aspiring Data Scientist',
    'a Data Engineer',
    'a Husband',
    'a Paws Daddy',
    'a Veteran (US and ROK)',
    'Motivated',
    'Positive'
  ];

  useEffect(() => {
    const timeout = setTimeout(() => {
      const current = typedTexts[currentIndex];
      
      if (isDeleting) {
        setCurrentText(current.substring(0, charIndex - 1));
        setCharIndex(charIndex - 1);
        
        if (charIndex === 0) {
          setIsDeleting(false);
          setCurrentIndex((currentIndex + 1) % typedTexts.length);
        }
      } else {
        setCurrentText(current.substring(0, charIndex + 1));
        setCharIndex(charIndex + 1);
        
        if (charIndex === current.length) {
          setTimeout(() => setIsDeleting(true), 1000);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [currentText, currentIndex, charIndex, isDeleting, typedTexts]);

  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: 'url(/assets/img/Cropped_IMG_6864.jpeg)',
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-white bg-opacity-80"></div>
      
      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold text-gray-700 mb-6">
            KC Kim
          </h1>
          
          <div className="text-xl md:text-2xl text-gray-600 mb-8 font-light">
            I&apos;m{' '}
            <span className="text-blue-600 font-medium">
              {currentText}
              <span className="animate-pulse">|</span>
            </span>
          </div>
          
          <motion.div
            className="flex justify-center space-x-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <a
              href="https://www.linkedin.com/in/kc-kim"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-12 h-12 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="https://www.github.com/24kool"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-12 h-12 bg-gray-800 text-white rounded-full hover:bg-gray-900 transition-colors"
            >
              <Github size={20} />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
