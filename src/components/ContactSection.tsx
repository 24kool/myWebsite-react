'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Linkedin, Github } from 'lucide-react';

const ContactSection: React.FC = () => {
  const contactInfo = {
    email: 'dreamerchel@gmail.com',
    phone: '+1 (541) 232-8956',
    linkedin: 'https://www.linkedin.com/in/kc-kim',
    github: 'https://www.github.com/24kool'
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            KC Kim
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-8"></div>
          
          <motion.div
            className="flex justify-center space-x-6 mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <a
              href={contactInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-12 h-12 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors"
            >
              <Linkedin size={20} />
            </a>
            <a
              href={contactInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-12 h-12 bg-gray-800 text-white rounded-full hover:bg-gray-900 transition-colors"
            >
              <Github size={20} />
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-8 mb-12"
        >
          {/* Email */}
          <motion.div variants={itemVariants} className="text-center">
            <div className="flex items-center justify-center w-16 h-16 bg-blue-100 text-blue-600 rounded-full mx-auto mb-4">
              <Mail size={24} />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Email</h3>
            <a
              href={`mailto:${contactInfo.email}`}
              className="text-gray-600 hover:text-blue-600 transition-colors"
            >
              {contactInfo.email}
            </a>
          </motion.div>

          {/* Phone */}
          <motion.div variants={itemVariants} className="text-center">
            <div className="flex items-center justify-center w-16 h-16 bg-blue-100 text-blue-600 rounded-full mx-auto mb-4">
              <Phone size={24} />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Phone</h3>
            <a
              href={`tel:${contactInfo.phone}`}
              className="text-gray-600 hover:text-blue-600 transition-colors"
            >
              {contactInfo.phone}
            </a>
          </motion.div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          className="text-center space-y-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <p className="text-lg text-gray-600">
            Feel free to shoot an email!
          </p>
          <p className="text-sm text-gray-500">
            Webpage was created using React and TypeScript
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
