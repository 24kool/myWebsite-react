'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';
import { Photo } from '@/types';

const PhotoSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'fam' | 'work' | 'college'>('all');
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  const photos: Photo[] = [
    {
      id: '1',
      src: '/assets/img/Pics/ED0E19C9-1088-4FE0-8C7D-55D4AC176E70_1_102_o.jpeg',
      title: 'College 1',
      category: 'college',
      description: 'Graduation'
    },
    {
      id: '2',
      src: '/assets/img/Pics/3B114E88-2DE3-4A27-B23D-43600B9CEF55_1_105_c.jpeg',
      title: 'Work 1',
      category: 'work',
      description: 'Work with Louie'
    },
    {
      id: '3',
      src: '/assets/img/Pics/IMG_8200.jpg',
      title: 'College 2',
      category: 'college',
      description: 'Graduation'
    },
    {
      id: '4',
      src: '/assets/img/Pics/36B55072-AC46-412B-AE91-CD2CF09A82C8_1_105_c.jpeg',
      title: 'Work 2',
      category: 'work',
      description: 'Military Mission in Texas'
    },
    {
      id: '5',
      src: '/assets/img/Pics/A2CAD22C-EF96-4930-BA98-1D410BBF7836_1_105_c.jpeg',
      title: 'Fam 6',
      category: 'fam',
      description: 'Paws'
    },
    {
      id: '6',
      src: '/assets/img/Pics/ADB2277B-4A28-421D-9DBC-A771E5767D6F.jpeg',
      title: 'Work 5',
      category: 'work',
      description: 'Military Mission'
    },
    {
      id: '7',
      src: '/assets/img/Pics/5E9F7009-AFEF-48E7-8E6E-43665DE236C4_1_105_c.jpeg',
      title: 'Work 6',
      category: 'work',
      description: 'The best Coworker'
    }
  ];

  const filterButtons = [
    { id: 'all', label: 'All' },
    { id: 'fam', label: 'Fam' },
    { id: 'work', label: 'Work' },
    { id: 'college', label: 'College' }
  ] as const;

  const filteredPhotos = activeFilter === 'all' 
    ? photos 
    : photos.filter(photo => photo.category === activeFilter);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="photo" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Photo
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          className="flex justify-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="bg-white rounded-full p-2 shadow-lg">
            {filterButtons.map((button) => (
              <button
                key={button.id}
                onClick={() => setActiveFilter(button.id)}
                className={`px-6 py-2 mx-1 rounded-full text-sm font-medium transition-colors ${
                  activeFilter === button.id
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                {button.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Photo Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {filteredPhotos.map((photo) => (
              <motion.div
                key={photo.id}
                variants={itemVariants}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4 }}
                className="group relative overflow-hidden rounded-lg shadow-lg bg-white cursor-pointer"
                onClick={() => setSelectedPhoto(photo)}
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={photo.src}
                    alt={photo.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex items-center justify-center">
                  <div className="text-center text-white transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <h4 className="text-lg font-semibold mb-2">{photo.title}</h4>
                    <p className="text-sm mb-4">{photo.description}</p>
                    <ZoomIn size={24} className="mx-auto" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedPhoto && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedPhoto(null)}
            >
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.5, opacity: 0 }}
                className="relative max-w-4xl max-h-full"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setSelectedPhoto(null)}
                  className="absolute top-4 right-4 z-10 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 transition-colors"
                >
                  <X size={24} />
                </button>
                
                <img
                  src={selectedPhoto.src}
                  alt={selectedPhoto.title}
                  className="max-w-full max-h-[80vh] object-contain rounded-lg"
                />
                
                <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-70 text-white p-4 rounded-b-lg">
                  <h3 className="text-xl font-semibold">{selectedPhoto.title}</h3>
                  <p className="text-gray-300">{selectedPhoto.description}</p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default PhotoSection;
