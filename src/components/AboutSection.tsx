'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { PersonalInfo } from '@/types';

const AboutSection: React.FC = () => {
  const personalInfo: PersonalInfo = {
    name: 'KC Kim (Kyoungcheol Kim)',
    title: 'New Grad Data Science',
    location: 'San Jose, CA USA',
    school: 'UC Berkeley, Class of 2023',
    degree: 'Bachelor of Data Science',
    email: 'dreamerchel@gmail.com',
    phone: '(541) 232-8956',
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
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 }
  };

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative overflow-hidden rounded-lg shadow-lg">
              <img
                src="/assets/img/Profile_KC.jpeg"
                alt="KC Kim Profile"
                className="w-full h-auto object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <motion.h3 
              variants={itemVariants}
              className="text-2xl font-semibold text-gray-700"
            >
              {personalInfo.title}
            </motion.h3>

            <motion.div variants={itemVariants} className="grid gap-4">
              <div className="flex items-center">
                <span className="text-blue-600 font-semibold min-w-[100px]">Name:</span>
                <span className="text-gray-700">{personalInfo.name}</span>
              </div>
              <div className="flex items-center">
                <span className="text-blue-600 font-semibold min-w-[100px]">Location:</span>
                <span className="text-gray-700">{personalInfo.location}</span>
              </div>
              <div className="flex items-center">
                <span className="text-blue-600 font-semibold min-w-[100px]">School:</span>
                <span className="text-gray-700">{personalInfo.school}</span>
              </div>
              <div className="flex items-center">
                <span className="text-blue-600 font-semibold min-w-[100px]">Degree:</span>
                <span className="text-gray-700">{personalInfo.degree}</span>
              </div>
            </motion.div>

            <motion.div 
              variants={itemVariants}
              className="prose prose-gray max-w-none"
            >
              <p className="text-gray-600 leading-relaxed">
                <strong>Hey, my name&apos;s KC!</strong> I graduated from UC Berkeley in May 2023, majoring in Data Science. 
                Originally from South Korea, I now live in the Bay Area. After serving in both the ROK Army and US Army, and gaining five years of 
                experience in different fields, I made the decision to go back to college and pursue a new career as an engineer. It was definitely 
                a tough time. I had to start from scratch, studying a whole new field as a full-time student. Simultaneously, I ran an online business 
                with my lovely wife to make ends meet in the Bay Area. Despite the challenges, I am thrilled to witness my continuous learning, growth, 
                and progress as I work towards my goals. I firmly believe in the phrase &quot;Connecting the dots.&quot; With my motivated, positive, and persevering 
                mindset, the threads of my experiences will form a vast and sturdy net. Thank you for visiting my website. GO BEARS!
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
