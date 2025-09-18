'use client'

import { motion } from 'framer-motion'
import { skills } from '../lib/data'

export function Skills() {
  const skillCategories = [
    { 
      title: "Frontend", 
      skills: skills.frontend, 
      icon: "🎨",
      gradient: "from-blue-500 to-cyan-500",
      bgGradient: "from-blue-500/10 to-cyan-500/10"
    },
    { 
      title: "Mobile", 
      skills: skills.mobile, 
      icon: "📱",
      gradient: "from-purple-500 to-pink-500",
      bgGradient: "from-purple-500/10 to-pink-500/10"
    },
    { 
      title: "Backend/APIs", 
      skills: skills.backend, 
      icon: "⚙️",
      gradient: "from-green-500 to-emerald-500",
      bgGradient: "from-green-500/10 to-emerald-500/10"
    },
    { 
      title: "Databases & BaaS", 
      skills: skills.databases, 
      icon: "🗄️",
      gradient: "from-orange-500 to-red-500",
      bgGradient: "from-orange-500/10 to-red-500/10"
    },
    { 
      title: "Tools & DevOps", 
      skills: skills.tools, 
      icon: "🛠️",
      gradient: "from-indigo-500 to-purple-500",
      bgGradient: "from-indigo-500/10 to-purple-500/10"
    },
    { 
      title: "Emerging Tech", 
      skills: skills.emerging, 
      icon: "🚀",
      gradient: "from-yellow-500 to-amber-500",
      bgGradient: "from-yellow-500/10 to-amber-500/10"
    }
  ]

  return (
    <section id="skills" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold gradient-text mb-6">
            Skills & Technologies
          </h2>
          <div className="w-32 h-1 mx-auto rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
          <p className="text-lg text-muted-foreground mt-6 max-w-2xl mx-auto">
            A comprehensive toolkit for building modern, performant applications across web and mobile platforms.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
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
              className="group relative glass-card rounded-3xl p-6 hover:shadow-2xl transition-all duration-500"
            >
              {/* Gradient background overlay */}
              <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${category.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              {/* Content */}
              <div className="relative z-10">
                <div className="flex items-center mb-6">
                  <motion.div
                    className="text-3xl mr-4 p-3 glass-card rounded-2xl"
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  >
                    {category.icon}
                  </motion.div>
                  <h3 className={`text-xl font-bold bg-gradient-to-r ${category.gradient} bg-clip-text text-transparent`}>
                    {category.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ 
                        duration: 0.3, 
                        delay: (index * 0.1) + (skillIndex * 0.05),
                        type: "spring",
                        stiffness: 200
                      }}
                      viewport={{ once: true }}
                      whileHover={{ 
                        scale: 1.05,
                        transition: { type: "spring", stiffness: 400, damping: 10 }
                      }}
                      className="relative overflow-hidden"
                    >
                      <span className="relative inline-block px-3 py-2 text-sm font-medium glass-card rounded-full hover:shadow-lg transition-all duration-300 shimmer group/skill">
                        <span className="relative z-10">{skill}</span>
                        <div className={`absolute inset-0 bg-gradient-to-r ${category.gradient} opacity-0 group-hover/skill:opacity-20 transition-opacity duration-300 rounded-full`} />
                      </span>
                    </motion.div>
                  ))}
                </div>

                {/* Skill count indicator */}
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  transition={{ duration: 1, delay: index * 0.1 + 0.5 }}
                  viewport={{ once: true }}
                  className="mt-4 h-1 rounded-full bg-gradient-to-r from-transparent via-current to-transparent opacity-30"
                />
                
                <div className="text-xs text-muted-foreground text-center mt-2">
                  {category.skills.length} technologies
                </div>
              </div>

              {/* Floating particles effect */}
              <div className="absolute inset-0 pointer-events-none">
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-white/30 rounded-full"
                    style={{
                      left: `${20 + i * 30}%`,
                      top: `${30 + i * 20}%`,
                    }}
                    animate={{
                      y: [-10, 10, -10],
                      opacity: [0.3, 0.8, 0.3],
                    }}
                    transition={{
                      duration: 3 + i,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.5,
                    }}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Skills summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="glass-card rounded-3xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold gradient-text mb-4">
              Always Learning, Always Growing
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Technology evolves rapidly, and so do I. I'm constantly exploring new frameworks, 
              tools, and paradigms to stay at the forefront of web and mobile development. Currently diving deep into 
              <span className="gradient-text font-semibold"> iOS development with Swift/SwiftUI</span> and 
              <span className="gradient-text font-semibold"> advanced React patterns</span>.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
