'use client'

import { motion } from 'framer-motion'
import { experience } from '../lib/data'
import { Briefcase, MapPin, Calendar, Users, TrendingUp } from 'lucide-react'

export function Experience() {
  return (
    <section id="experience" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold gradient-text mb-6">
            Professional Journey
          </h2>
          <div className="w-32 h-1 mx-auto rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A timeline of roles where I've delivered impactful solutions and drove technical excellence
          </p>
        </motion.div>

        <div className="relative">
          {/* Animated Timeline line */}
          <motion.div
            className="absolute left-6 md:left-1/2 md:transform md:-translate-x-0.5 top-0 bottom-0 w-1 rounded-full bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 opacity-60"
            initial={{ height: 0 }}
            whileInView={{ height: '100%' }}
            transition={{ duration: 2, ease: "easeInOut" }}
            viewport={{ once: true }}
          />

          {experience.map((job, index) => (
            <motion.div
              key={`${job.company}-${job.period}`}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.2,
                type: "spring",
                stiffness: 100
              }}
              viewport={{ once: true }}
              className={`relative mb-16 ${
                index % 2 === 0 ? 'md:ml-8 md:pr-8' : 'md:mr-8 md:ml-auto md:pl-8'
              } md:w-1/2`}
            >
              {/* Animated Timeline dot */}
              <motion.div
                className={`absolute top-8 w-6 h-6 rounded-full border-4 border-white dark:border-gray-900 z-10 ${
                  index % 2 === 0 ? 'left-3 md:-left-3' : 'left-3 md:-right-3'
                } transform -translate-x-3 md:translate-x-0`}
                style={{
                  background: `linear-gradient(135deg, 
                    hsl(${220 + index * 40}, 70%, 60%), 
                    hsl(${280 + index * 40}, 70%, 60%))`
                }}
                initial={{ scale: 0, rotate: -180 }}
                whileInView={{ scale: 1, rotate: 0 }}
                transition={{ delay: index * 0.2 + 0.3, type: "spring", stiffness: 400 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.2, rotate: 180 }}
              >
                <div className="absolute inset-0 rounded-full bg-white dark:bg-gray-900 opacity-20"></div>
              </motion.div>

              {/* Experience Card */}
              <motion.div
                className="ml-8 md:ml-0 gradient-border rounded-3xl p-6 hover:shadow-2xl transition-all duration-500 group"
                whileHover={{ 
                  scale: 1.02,
                  y: -5,
                  transition: { type: "spring", stiffness: 400, damping: 10 }
                }}
              >
                {/* Company Header */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4">
                  <div className="flex-1">
                    <motion.div
                      className="flex items-center gap-3 mb-2"
                      whileHover={{ x: 5 }}
                      transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    >
                      <div className="w-10 h-10 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
                        <Briefcase className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold gradient-text group-hover:scale-105 transition-transform duration-300">
                          {job.title}
                        </h3>
                        <h4 className="text-lg font-semibold text-blue-600 dark:text-blue-400">
                          {job.company}
                        </h4>
                      </div>
                    </motion.div>
                  </div>

                  <div className="flex flex-col sm:items-end gap-2 mt-2 sm:mt-0">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      <span>{job.period}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      <span>{job.location}</span>
                    </div>
                    <motion.span
                      className="inline-block px-3 py-1 glass-card rounded-full text-xs font-medium"
                      whileHover={{ scale: 1.05 }}
                      transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    >
                      {job.type}
                    </motion.span>
                  </div>
                </div>

                {/* Achievements */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 mb-3">
                    <TrendingUp className="w-4 h-4 text-green-500" />
                    <span className="text-sm font-medium text-green-600 dark:text-green-400">Key Achievements</span>
                  </div>
                  
                  {job.achievements.map((achievement, achievementIndex) => (
                    <motion.div
                      key={achievementIndex}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: (index * 0.2) + (achievementIndex * 0.1) }}
                      viewport={{ once: true }}
                      className="flex items-start gap-3 p-3 glass-card rounded-2xl hover:shadow-md transition-all duration-300 group/item"
                    >
                      <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 mt-2 flex-shrink-0 group-hover/item:scale-150 transition-transform duration-300"></div>
                      <span className="text-muted-foreground leading-relaxed text-sm group-hover/item:text-foreground transition-colors duration-300">
                        {achievement}
                      </span>
                    </motion.div>
                  ))}
                </div>

                {/* Floating particles effect */}
                <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  {[...Array(3)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-1 h-1 bg-blue-400/40 rounded-full"
                      style={{
                        left: `${20 + i * 25}%`,
                        top: `${30 + i * 15}%`,
                      }}
                      animate={{
                        y: [-10, 10, -10],
                        opacity: [0.2, 0.8, 0.2],
                        scale: [0.5, 1, 0.5],
                      }}
                      transition={{
                        duration: 3 + i * 0.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: i * 0.3,
                      }}
                    />
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Summary Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="glass-card rounded-3xl p-8 max-w-4xl mx-auto">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Users className="w-6 h-6 text-blue-500" />
              <h3 className="text-2xl font-bold gradient-text">
                4+ Years of Impact
              </h3>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Throughout my career, I've consistently delivered high-performance applications that serve thousands of users, 
              optimized development workflows, and mentored teams to achieve technical excellence.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { label: 'Projects Delivered', value: '20+' },
                { label: 'Users Impacted', value: '10K+' },
                { label: 'Performance Gains', value: '50%+' },
                { label: 'Team Members', value: '15+' }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="text-2xl font-bold gradient-text">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
