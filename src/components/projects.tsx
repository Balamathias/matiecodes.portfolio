'use client'

import { motion } from 'framer-motion'
import { projects } from '../lib/data'
import { ExternalLink, Github, Star, TrendingUp } from 'lucide-react'
import Image from 'next/image'

export function Projects() {
  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold gradient-text mb-6">
            Featured Projects
          </h2>
          <div className="w-32 h-1 mx-auto rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A showcase of applications that demonstrate technical excellence, user experience focus, and real-world impact.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.name}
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
                y: -8,
                transition: { type: "spring", stiffness: 400, damping: 10 }
              }}
              className="group relative glass-card rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-500"
            >
              {/* Project Image with Gradient Overlay */}
              <div className="relative h-48 overflow-hidden rounded-t-3xl">
                <div 
                  className="absolute inset-0 bg-gradient-to-br from-blue-500/80 via-purple-500/80 to-pink-500/80"
                  style={{
                    backgroundImage: `linear-gradient(135deg, 
                      hsl(${220 + index * 30}, 70%, 60%), 
                      hsl(${280 + index * 30}, 70%, 60%))`,
                  }}
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-500" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    className="text-center text-white"
                    whileHover={{ scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    <h3 className="text-2xl font-bold tracking-wider mb-2">{project.name}</h3>
                    <div className="w-12 h-1 bg-white/60 mx-auto rounded-full" />
                  </motion.div>
                </div>
                
                {/* Floating particles */}
                <div className="absolute inset-0 pointer-events-none">
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-1 h-1 bg-white/40 rounded-full"
                      style={{
                        left: `${10 + i * 20}%`,
                        top: `${20 + (i % 3) * 20}%`,
                      }}
                      animate={{
                        y: [-20, 20, -20],
                        opacity: [0.2, 0.8, 0.2],
                        scale: [0.5, 1, 0.5],
                      }}
                      transition={{
                        duration: 4 + i * 0.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: i * 0.3,
                      }}
                    />
                  ))}
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="space-y-3">
                  <h3 className="text-xl font-bold gradient-text group-hover:scale-105 transition-transform duration-300">
                    {project.name}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.slice(0, 4).map((tech, techIndex) => (
                    <motion.span
                      key={techIndex}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: (index * 0.1) + (techIndex * 0.05) }}
                      whileHover={{ scale: 1.1 }}
                      className="px-3 py-1 text-xs font-medium glass-card rounded-full hover:shadow-md transition-all duration-300"
                    >
                      {tech}
                    </motion.span>
                  ))}
                  {project.tech.length > 4 && (
                    <span className="px-3 py-1 text-xs font-medium glass-card rounded-full text-muted-foreground">
                      +{project.tech.length - 4}
                    </span>
                  )}
                </div>

                {/* Impact Section */}
                <motion.div 
                  className="glass-card rounded-2xl p-4 space-y-2"
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <div className="flex items-center gap-2 text-green-400">
                    <TrendingUp className="w-4 h-4" />
                    <span className="text-sm font-medium">Impact</span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {project.impact}
                  </p>
                </motion.div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-2">
                  <motion.a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/btn flex-1 relative gradient-border rounded-2xl px-4 py-3 text-center font-medium transition-all duration-300 hover:shadow-lg"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span className="flex items-center justify-center gap-2 gradient-text">
                      <ExternalLink className="w-4 h-4 transition-transform group-hover/btn:rotate-12" />
                      Live Demo
                    </span>
                  </motion.a>
                  
                  {project.github && (
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/btn glass-card rounded-2xl px-4 py-3 font-medium transition-all duration-300 hover:shadow-lg flex items-center justify-center"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      title="View Source Code"
                    >
                      <Github className="w-4 h-4 transition-transform group-hover/btn:rotate-12" />
                    </motion.a>
                  )}
                </div>
              </div>

              {/* Hover glow effect */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </motion.div>
          ))}
        </div>

        {/* View All Projects CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <motion.div
            className="inline-block glass-card rounded-3xl p-8 hover:shadow-2xl transition-all duration-500"
            whileHover={{ scale: 1.02 }}
          >
            <h3 className="text-2xl font-bold gradient-text mb-4">
              Interested in More?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Explore my complete collection of projects, experiments, and contributions on GitHub.
            </p>
            <motion.a
              href="https://github.com/balamathias"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 gradient-border rounded-2xl px-8 py-4 text-lg font-semibold transition-all duration-300 hover:shadow-xl glow-effect"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Github className="w-5 h-5 transition-transform group-hover:rotate-12" />
              <span className="gradient-text">View All Projects</span>
              <Star className="w-4 h-4 transition-transform group-hover:scale-110" />
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
