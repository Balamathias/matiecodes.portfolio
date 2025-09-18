'use client'

import { motion } from 'framer-motion'
import { ArrowDown, Download, ExternalLink, Github, Linkedin, Mail, MapPin, Twitter } from 'lucide-react'
import Link from 'next/link'
import { personalInfo, about } from '../lib/data'
import Image from 'next/image'

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.4, 0.25, 1],
      },
    },
  }

  const floatingVariants = {
    floating: {
      y: [-10, 10, -10],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center px-4 py-20 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-1/4 left-1/4 w-28 h-28 rounded-full opacity-20"
          style={{
            background: 'var(--gradient-primary)',
            filter: 'blur(40px)',
          }}
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute top-3/4 right-1/4 w-24 h-24 rounded-full opacity-15"
          style={{
            background: 'var(--gradient-secondary)',
            filter: 'blur(30px)',
          }}
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          className="text-center space-y-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Main heading */}
          <motion.div variants={itemVariants as any} className="space-y-4">
            <motion.div
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight flex flex-col items-center gap-6"
              variants={floatingVariants as any}
              animate="floating"
            >
              <Image
                src="/ladalo-profile-image.jpeg"
                alt="Hero Image"
                 height={200}
                 width={200}
                className="rounded-full object-cover h-[200px] w-[200px]"
              />
            </motion.div>
            <motion.h1 
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight"
              variants={floatingVariants as any}
              animate="floating"
            >
              <span className="block">Hi, {"I'm"}</span>
              <span className="block gradient-text animated-gradient">{personalInfo.name}</span>
            </motion.h1>
            
            <motion.div
              className="inline-block glass-card rounded-2xl px-6 py-3 shimmer"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <p className="text-lg sm:text-xl text-muted-foreground font-medium">
                {personalInfo.title}
              </p>
            </motion.div>
          </motion.div>

          {/* Subtitle */}
          <motion.div variants={itemVariants as any} className="max-w-4xl mx-auto">
            <p className="text-lg sm:text-xl lg:text-2xl text-muted-foreground leading-relaxed">
              {personalInfo.description}
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div 
            variants={itemVariants as any}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href="#projects"
                className="group relative inline-flex items-center gap-2 gradient-border rounded-2xl px-8 py-4 text-lg font-semibold transition-all duration-300 hover:shadow-xl glow-effect"
              >
                <span className="gradient-text">View My Work</span>
                <ExternalLink className="w-5 h-5 transition-transform group-hover:rotate-12" />
              </Link>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href="#contact"
                className="group glass-card rounded-2xl px-8 py-4 text-lg font-semibold transition-all duration-300 hover:shadow-xl flex items-center gap-2"
              >
                Get in Touch
                <Mail className="w-5 h-5 transition-transform group-hover:rotate-12" />
              </Link>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group glass-card rounded-2xl px-6 py-4 text-lg font-semibold transition-all duration-300 hover:shadow-xl flex items-center gap-2"
              >
                Resume
                <Download className="w-5 h-5 transition-transform group-hover:translate-y-1" />
              </Link>
            </motion.div>
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={itemVariants as any}
            className="flex justify-center gap-4"
          >
            {[
              { icon: Github, href: 'https://github.com/Ladalo-Daniel', label: 'GitHub' },
              { icon: Linkedin, href: 'https://x.com/LadaloDaniel', label: 'LinkedIn' },
              { icon: Twitter, href: 'https://x.com/LadaloDaniel', label: 'Twitter' },
              { icon: Mail, href: 'mailto:balaladalo@gmail.com', label: 'Email' },
            ].map((social, index) => (
              <motion.div
                key={social.label}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + index * 0.1 }}
              >
                <Link
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 hover:shadow-lg group"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5 transition-colors group-hover:text-blue-400" />
                </Link>
              </motion.div>
            ))}
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            variants={itemVariants as any}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="glass-card w-10 h-16 rounded-full flex items-end justify-center pb-2"
            >
              <ArrowDown className="w-4 h-4 opacity-60" />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export function About() {
  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="gradient-border rounded-3xl p-8 sm:p-12 space-y-8"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.02 }}
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold gradient-text mb-4">
              About Me
            </h2>
            <div className="w-24 h-1 mx-auto rounded-full bg-gradient-to-r from-blue-500 to-purple-500"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              {about.bio.split('\n\n').map((paragraph, index) => (
                <p key={index} className="text-lg leading-relaxed text-muted-foreground">
                  {paragraph}
                </p>
              ))}
              
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="w-5 h-5 text-blue-400" />
                <span>Abuja, Nigeria</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="glass-card rounded-2xl p-6 space-y-4">
                <h3 className="text-xl font-semibold gradient-text">Community Involvement</h3>
                <ul className="space-y-3">
                  {about.communities.map((community, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 mt-2 flex-shrink-0"></div>
                      <span className="text-muted-foreground">{community}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="glass-card rounded-2xl p-6 glow-effect">
                <h3 className="text-lg font-semibold gradient-text mb-4">Current Focus</h3>
                <div className="space-y-3">
                  {[
                    { label: 'React 19 & Next.js 15', color: 'from-blue-400 to-cyan-400' },
                    { label: 'React Native Development', color: 'from-purple-400 to-pink-400' },
                    { label: 'Swift/SwiftUI (iOS Development)', color: 'from-green-400 to-emerald-400' },
                    { label: 'Performance Optimization', color: 'from-orange-400 to-red-400' },
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${item.color}`}></div>
                      <span className="text-muted-foreground">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
