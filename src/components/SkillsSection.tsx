'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Download, ExternalLink } from 'lucide-react';
import { Skill, Experience, Project } from '@/types';

const SkillsSection: React.FC = () => {
  const skills: Skill[] = [
    {
      category: 'Languages',
      items: 'Python, Java, SQL, Regular Expressions(Regex), HTML/CSS, SwiftUI'
    },
    {
      category: 'Frameworks/Technologies',
      items: 'Machine learning(linear regression, logistic regression, decision trees, random forest, clustering, neural networks), Jupyter Notebook, Spyder, Pandas, Scikit-Learn, NumPy, Data Visualization: Matplotlib, seaborn, GitHub, Unit Testing, Object Oriented Programming (OOP), MySQL, Pandas, Scikit-Learn, NumPy, Matplotlib, Data Visualization, Bootstrap, Basic AWS Skills(EC2, S3, Security), Figma'
    },
    {
      category: 'Additional',
      items: 'Security Clearance (Secret), SolidWorks, Premier Pro, Acrobat, Microsoft Office, Google Suite, Korean'
    },
    {
      category: 'Relevant Coursework',
      items: 'Computer Programs | Data Structures | Algorithms | Data Science Techniques | Machine Learning | Business Analytics | Engineering Stats, QC and Forecasting | Data Mining | Probability Engineering | Linear Algebra'
    }
  ];

  const experiences: Experience[] = [
    {
      id: '1',
      title: 'Business Analyst & Founder (Mid-century Vintage Furniture E-Commerce/ Wholesale)',
      company: 'MUSTI Inc – San Francisco, CA',
      period: 'Jan, 2021 - Jan 2023',
      location: 'San Francisco, CA',
      description: [
        'Achieved a 30% increase in annual sales, totaling $250k, while boosting profit margins by 55% through data-driven trend analysis and the strategic implementation and management of sales, purchasing, logistics, inventory, and assortment strategies for specialty accounts.',
        'Ensured global compliance adherence and conducted business activities in alignment with regulatory standards.',
        'Achieved annual sales for $250k while attending school as a full-time student.'
      ]
    },
    {
      id: '2',
      title: 'US Army Patient Administration Specialist',
      company: 'US Army Reserve Combat Hospital',
      period: 'Oct 2016 - Oct 2023',
      location: 'Dublin, CA / Los Angeles, CA',
      description: [
        'Utilized and maintained software applications and systems relevant to patient administration functions.',
        'Ensured medical record management, optimal performance, security, and compliance with data privacy regulations.'
      ]
    },
    {
      id: '3',
      title: 'Human Resource & Administrative Specialist',
      company: 'SENA Technologies Inc',
      period: 'Jun 2019 - Jan 2021',
      location: 'Irvine, CA',
      description: [
        'Saved 30% of time by proactively implementing an automated HR data system using new technologies such as google spread sheet and excel (Pivot tables, conditional formatting, xlookup & vlookup, automated data alert)',
        'Enhanced communication efficiency and customer service by redesigning and implementing the RingCentral phone system.'
      ]
    }
  ];

  const projects: Project[] = [
    {
      id: '1',
      title: 'Correlation between NBA and NCAA | Data Science _ Python',
      description: 'Created a model using machine learning methods to scout for future prominent potential stars in the NBA using the data and the NCAA statistics for each player: Python. Data Cleaning, EDA, Correlation Analysis using heatmap, Train/Test datasets using linear regression, random forest regression, SVM and neural network.',
      technologies: 'Python, Machine Learning, Data Science',
      githubLink: 'https://bit.ly/43j7TUN'
    },
    {
      id: '2',
      title: 'Sonification | NASA Hackerthon _ Python, Streamlit',
      description: 'Designed & developed sonification, translations of 2D astronomical data into sound, to provide a different perceptual path that can help understand and appreciate the wonders of the universe. Used OpenCV to extract the RGB values from the image. Then, used each infrared image to determine out note\'s pitch, volume, and length. Stored these values in a Numpy array as input for audio and finally, used a library, Sounddevice, to output data.',
      technologies: 'Python, Streamlit, OpenCV, Numpy',
      githubLink: 'http://bit.ly/3ZO3fOq'
    },
    {
      id: '3',
      title: 'Travel Club | Object Oriented Programming _ Java',
      description: 'By receiving console-based inputs from users, it implements the functions of registering, searching, modifying, and removing the information. When register a new user, it automatically issues registration time, date, and unique ID using the SimpleDateFormat and UUID.',
      technologies: 'Java, OOP',
      githubLink: 'https://bit.ly/3Ocn7qz'
    },
    {
      id: '4',
      title: 'Gitlet | Object Oriented Programming _ Java',
      description: 'Designed and implemented mini-version of Git, version-control system using Java. It has commands; \'init\', \'add\', \'commit\', \'rm\', branch\', \'merge\', \'find\', \'status\', \'checkout\' and \'reset.\'',
      technologies: 'Java, OOP, Git',
      githubLink: 'https://bit.ly/3NStzlf'
    }
  ];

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
    <section id="skills" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            RESUME
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
        </motion.div>

        {/* Skills */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-gray-800 mb-8">Technical Skills</h3>
          <div className="space-y-6">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-gray-50 p-6 rounded-lg"
              >
                <h4 className="text-lg font-semibold text-blue-600 mb-3">
                  {skill.category}:
                </h4>
                <p className="text-gray-700 leading-relaxed">{skill.items}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Resume Download */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl font-bold text-gray-800 mb-6">Resume Download</h3>
          <a
            href="/assets/resume/KC_Kim_Resume DS.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Download size={20} className="mr-2" />
            Download Resume
          </a>
          <p className="text-gray-600 mt-4">Last updated 11/09/2023</p>
        </motion.div>

        {/* Experience and Projects Grid */}
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Experience */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-gray-800 mb-8">Professional Experience</h3>
            <div className="space-y-8">
              {experiences.map((exp) => (
                <motion.div
                  key={exp.id}
                  variants={itemVariants}
                  className="relative pl-6 border-l-2 border-blue-600"
                >
                  <div className="absolute w-4 h-4 bg-white border-2 border-blue-600 rounded-full -left-2 top-0"></div>
                  <h4 className="text-lg font-semibold text-blue-600 mb-2">
                    {exp.title}
                  </h4>
                  <div className="bg-gray-100 text-sm font-medium text-gray-700 px-3 py-1 rounded inline-block mb-2">
                    {exp.period}
                  </div>
                  <p className="text-gray-600 mb-3">{exp.company}</p>
                  <ul className="space-y-2">
                    {exp.description.map((desc, index) => (
                      <li key={index} className="text-gray-700 text-sm leading-relaxed">
                        • {desc}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Projects */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-gray-800 mb-8">Projects</h3>
            <div className="space-y-8">
              {projects.map((project) => (
                <motion.div
                  key={project.id}
                  variants={itemVariants}
                  className="relative pl-6 border-l-2 border-blue-600"
                >
                  <div className="absolute w-4 h-4 bg-white border-2 border-blue-600 rounded-full -left-2 top-0"></div>
                  <h4 className="text-lg font-semibold text-blue-600 mb-2">
                    {project.title}
                  </h4>
                  <p className="text-gray-700 text-sm leading-relaxed mb-3">
                    {project.description}
                  </p>
                  {project.githubLink && (
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-blue-600 hover:text-blue-700 text-sm"
                    >
                      <ExternalLink size={16} className="mr-1" />
                      GitHub Link
                    </a>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Others */}
        <motion.div
          className="mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl font-bold text-gray-800 mb-6">Others</h3>
          <ul className="space-y-3 text-gray-700">
            <li>• US Army & Republic of Korea Army Veteran. Participated in missions during the COVID to provide free medical care to civilians in Texas. Awarded for outstanding achievement in managing real-life data reporting.</li>
            <li>• Security Clearance (Secret)</li>
            <li>• Authorized to work for any US employers.</li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
