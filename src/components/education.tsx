'use client'

import { motion } from 'framer-motion'
import { certifications, education } from '../lib/data'
import { GraduationCap, Award, Calendar, ExternalLink, Star, BookOpen } from 'lucide-react'

export function Education() {
  return (
    <section id="education" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold gradient-text mb-6">
            Education & Certifications
          </h2>
          <div className="w-32 h-1 mx-auto rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Continuous learning through formal education and professional certifications in cutting-edge technologies
          </p>
        </motion.div>

        {/* Education Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <motion.div
            className="gradient-border rounded-3xl p-8 hover:shadow-2xl transition-all duration-500 group"
            whileHover={{ 
              scale: 1.02,
              y: -5,
              transition: { type: "spring", stiffness: 400, damping: 10 }
            }}
          >
            <div className="flex flex-col md:flex-row items-start gap-6">
              {/* Icon Section */}
              <motion.div
                className="relative"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <div className="w-16 h-16 rounded-3xl bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center shadow-lg">
                  <GraduationCap className="w-8 h-8 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                  <Star className="w-3 h-3 text-white" />
                </div>
              </motion.div>

              {/* Content Section */}
              <div className="flex-1">
                <motion.h3
                  className="text-2xl md:text-3xl font-bold gradient-text mb-2 group-hover:scale-105 transition-transform duration-300"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  {education.degree}
                </motion.h3>
                
                <h4 className="text-xl font-semibold text-blue-600 dark:text-blue-400 mb-3">
                  {education.institution}
                </h4>
                
                <div className="flex items-center gap-2 text-muted-foreground mb-4">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm">{education.period}</span>
                </div>
                
                <p className="text-muted-foreground leading-relaxed">
                  {education.description}
                </p>

                {/* Achievement badges */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {['Computer Science', 'Software Engineering', 'Algorithm', 'System Design', 'Problem Solving'].map((skill, index) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      viewport={{ once: true }}
                      whileHover={{ scale: 1.05 }}
                      className="px-3 py-1 text-xs font-medium glass-card rounded-full"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating particles effect */}
            <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              {[...Array(4)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 bg-blue-400/40 rounded-full"
                  style={{
                    left: `${15 + i * 20}%`,
                    top: `${25 + (i % 2) * 30}%`,
                  }}
                  animate={{
                    y: [-15, 15, -15],
                    opacity: [0.2, 0.8, 0.2],
                    scale: [0.5, 1.2, 0.5],
                  }}
                  transition={{
                    duration: 4 + i * 0.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: i * 0.4,
                  }}
                />
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Certifications Grid */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-8"
          >
            <BookOpen className="w-6 h-6 text-blue-500" />
            <h3 className="text-2xl font-bold gradient-text">Professional Trainings & Certifications</h3>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.1,
                  type: "spring",
                  stiffness: 100
                }}
                viewport={{ once: true }}
                whileHover={{ 
                  scale: 1.02,
                  y: -5,
                  transition: { type: "spring", stiffness: 400, damping: 10 }
                }}
                className="group glass-card rounded-3xl p-6 hover:shadow-2xl transition-all duration-500"
              >
                <div className="flex items-start gap-4">
                  {/* Certificate Icon */}
                  <motion.div
                    className="relative"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    <div 
                      className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-md"
                      style={{
                        background: `linear-gradient(135deg, 
                          hsl(${200 + index * 50}, 70%, 60%), 
                          hsl(${250 + index * 50}, 70%, 60%))`
                      }}
                    >
                      <Award className="w-6 h-6 text-white" />
                    </div>
                    <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                      <span className="text-xs font-bold text-white">✓</span>
                    </div>
                  </motion.div>

                  {/* Content */}
                  <div className="flex-1">
                    <motion.h3
                      className="text-lg font-bold gradient-text mb-1 group-hover:scale-105 transition-transform duration-300"
                      whileHover={{ x: 3 }}
                      transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    >
                      {cert.title}
                    </motion.h3>
                    
                    <h4 className="font-semibold text-blue-600 dark:text-blue-400 mb-2">
                      {cert.institution}
                    </h4>
                    
                    <div className="flex items-center gap-2 text-muted-foreground mb-3">
                      <Calendar className="w-3 h-3" />
                      <span className="text-sm">{cert.year}</span>
                    </div>
                    
                    <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                      {cert.description}
                    </p>

                    {/* Skills tags */}
                    <div className="flex flex-wrap gap-1 mb-3">
                      {cert.skills?.slice(0, 3).map((skill, skillIndex) => (
                        <motion.span
                          key={skill}
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ delay: (index * 0.1) + (skillIndex * 0.05) }}
                          viewport={{ once: true }}
                          className="px-2 py-1 text-xs glass-card rounded-lg"
                        >
                          {skill}
                        </motion.span>
                      )) || []}
                    </div>

                    {/* View Certificate Link */}
                    <motion.a
                      href={cert?.url || '#'}
                      className="inline-flex items-center gap-1 text-sm text-blue-500 hover:text-blue-600 transition-colors duration-300"
                      whileHover={{ x: 3 }}
                      transition={{ type: "spring", stiffness: 400, damping: 10 }}
                      target='_blank'
                      referrerPolicy='no-referrer'
                    >
                      <span>View Certificate</span>
                      <ExternalLink className="w-3 h-3" />
                    </motion.a>
                  </div>
                </div>

                {/* Hover glow effect */}
                <div 
                  className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `linear-gradient(135deg, 
                      hsla(${200 + index * 50}, 70%, 60%, 0.05), 
                      hsla(${250 + index * 50}, 70%, 60%, 0.05))`
                  }}
                />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Continuous Learning CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="glass-card rounded-3xl p-8 max-w-3xl mx-auto">
            <motion.div
              className="w-16 h-16 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center mx-auto mb-4"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <BookOpen className="w-8 h-8 text-white" />
            </motion.div>
            
            <h3 className="text-2xl font-bold gradient-text mb-4">
              Committed to Continuous Learning
            </h3>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              Technology evolves rapidly, and I stay ahead by continuously updating my skills. 
              Currently pursuing advanced certifications in <span className="gradient-text font-semibold">Advanced Frontend Patterns</span> and 
              <span className="gradient-text font-semibold"> iOS Development with Swift/SwiftUI</span>.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
