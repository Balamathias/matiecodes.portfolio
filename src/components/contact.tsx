'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { personalInfo } from '../lib/data'
import { Mail, MapPin, Send, Github, Linkedin, Twitter, Download, ExternalLink, Phone } from 'lucide-react'

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    
    // Client-side validation
    const validationError = validateForm()
    if (validationError) {
      setError(validationError)
      return
    }
    
    setIsSubmitting(true)
    
    try {
      const response = await fetch('/api/mail-me', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (response.ok) {
        setSubmitted(true)
        setFormData({ name: '', email: '', message: '' })
        // Reset success message after 5 seconds
        setTimeout(() => setSubmitted(false), 5000)
      } else {
        setError(data.error || 'Failed to send message. Please try again.')
      }
    } catch (error) {
      console.error('Error sending message:', error)
      setError('Network error. Please check your connection and try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
    // Clear error when user starts typing
    if (error) setError('')
  }

  const validateForm = () => {
    if (!formData.name.trim()) return 'Name is required'
    if (!formData.email.trim()) return 'Email is required'
    if (!formData.message.trim()) return 'Message is required'
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) return 'Please enter a valid email address'
    
    if (formData.message.trim().length < 10) return 'Message must be at least 10 characters long'
    if (formData.message.trim().length > 1000) return 'Message must be less than 1000 characters'
    
    return null
  }

  const socialLinks = [
    {
      name: 'GitHub',
      href: personalInfo.links.github,
      icon: Github,
      gradient: 'from-gray-600 to-gray-800',
      bgGradient: 'from-gray-500/10 to-gray-600/10'
    },
    {
      name: 'LinkedIn',
      href: personalInfo.links.linkedin,
      icon: Linkedin,
      gradient: 'from-blue-600 to-blue-800',
      bgGradient: 'from-blue-500/10 to-blue-600/10'
    },
    {
      name: 'Twitter',
      href: personalInfo.links.twitter,
      icon: Twitter,
      gradient: 'from-sky-500 to-blue-600',
      bgGradient: 'from-sky-500/10 to-blue-600/10'
    },
    {
      name: 'Resume',
      href: '/resume.pdf',
      icon: Download,
      gradient: 'from-purple-600 to-pink-600',
      bgGradient: 'from-purple-500/10 to-pink-600/10'
    }
  ]

  return (
    <section id="contact" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold gradient-text mb-6">
            Let's Build Something Amazing Together
          </h2>
          <div className="w-32 h-1 mx-auto rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {"I'm"} always excited to discuss new opportunities, interesting projects, or just have a conversation about the latest in web development and mobile technology.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="gradient-border rounded-3xl p-8 relative z-10">
              <h3 className="text-2xl font-bold gradient-text mb-6">Send me a message</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6 relative z-20">
                <div className="grid sm:grid-cols-2 gap-6">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    viewport={{ once: true }}
                    className="relative z-30"
                  >
                    <label htmlFor="name" className="block text-sm font-medium text-muted-foreground mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-background/80 backdrop-blur-sm border border-border rounded-2xl focus:ring-2 focus:ring-blue-500/50 transition-all duration-300 placeholder:text-muted-foreground/50 hover:shadow-lg focus:outline-none relative z-40"
                      placeholder="John Doe"
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="relative z-30"
                  >
                    <label htmlFor="email" className="block text-sm font-medium text-muted-foreground mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-background/80 backdrop-blur-sm border border-border rounded-2xl focus:ring-2 focus:ring-blue-500/50 transition-all duration-300 placeholder:text-muted-foreground/50 hover:shadow-lg focus:outline-none relative z-40"
                      placeholder="john@example.com"
                    />
                  </motion.div>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  viewport={{ once: true }}
                  className="relative z-30"
                >
                  <label htmlFor="message" className="block text-sm font-medium text-muted-foreground mb-2">
                    Message
                  </label>
                  <div className="relative">
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 bg-background/80 backdrop-blur-sm border border-border rounded-2xl focus:ring-2 focus:ring-blue-500/50 transition-all duration-300 resize-none placeholder:text-muted-foreground/50 hover:shadow-lg focus:outline-none relative z-40"
                      placeholder="Tell me about your project, ask a question, or just say hello!"
                    />
                    <div className="absolute bottom-3 right-3 text-xs text-muted-foreground/70 pointer-events-none z-50">
                      {formData.message.length}/1000
                    </div>
                  </div>
                </motion.div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting || !formData.name.trim() || !formData.email.trim() || !formData.message.trim()}
                  className="group relative w-full gradient-border rounded-2xl px-8 py-4 font-semibold transition-all duration-300 hover:shadow-xl glow-effect disabled:opacity-50 disabled:cursor-not-allowed z-30"
                  whileHover={{ scale: (isSubmitting || !formData.name.trim() || !formData.email.trim() || !formData.message.trim()) ? 1 : 1.02 }}
                  whileTap={{ scale: (isSubmitting || !formData.name.trim() || !formData.email.trim() || !formData.message.trim()) ? 1 : 0.98 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  viewport={{ once: true }}
                >
                  <span className="flex items-center justify-center gap-2 gradient-text">
                    {isSubmitting ? (
                      <>
                        <motion.div
                          className="w-5 h-5 border-2 border-blue-400/30 border-t-blue-400 rounded-full"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                        Send Message
                      </>
                    )}
                  </span>
                </motion.button>

                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className="glass-card rounded-2xl p-4 text-center glow-effect"
                  >
                    <div className="text-green-400 text-lg font-medium mb-2">
                      Message sent successfully! 🎉
                    </div>
                    <p className="text-muted-foreground text-sm">
                      Thank you for reaching out. I'll get back to you within 24 hours.
                    </p>
                  </motion.div>
                )}

                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className="glass-card rounded-2xl p-4 text-center border-red-500/20"
                  >
                    <div className="text-red-400 text-lg font-medium mb-2">
                      Oops! Something went wrong 😕
                    </div>
                    <p className="text-muted-foreground text-sm">
                      {error}
                    </p>
                    <button
                      onClick={() => setError('')}
                      className="mt-2 text-sm text-blue-400 hover:text-blue-300 transition-colors"
                    >
                      Try again
                    </button>
                  </motion.div>
                )}
              </form>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* Direct Contact */}
            <div className="glass-card rounded-3xl p-6 space-y-6">
              <h3 className="text-xl font-bold gradient-text mb-4">Get in Touch</h3>
              
              <motion.div 
                className="space-y-4"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <div className="flex items-center gap-3 p-3 glass-card rounded-2xl hover:shadow-lg transition-all duration-300">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <a 
                      href={`mailto:${personalInfo.email}`} 
                      className="font-medium hover:text-blue-400 transition-colors duration-300"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 glass-card rounded-2xl">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Location</p>
                    <p className="font-medium">{personalInfo.location}</p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Social Links */}
            <div className="glass-card rounded-3xl p-6">
              <h3 className="text-xl font-bold gradient-text mb-6">Connect Online</h3>
              <div className="space-y-3">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 p-3 glass-card rounded-2xl hover:shadow-lg transition-all duration-300"
                    whileHover={{ scale: 1.02, x: 5 }}
                    whileTap={{ scale: 0.98 }}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 * index }}
                    viewport={{ once: true }}
                  >
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-r ${social.gradient} flex items-center justify-center`}>
                      <social.icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium group-hover:text-blue-400 transition-colors duration-300">
                        {social.name}
                      </p>
                    </div>
                    <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-blue-400 transition-all duration-300 group-hover:translate-x-1" />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Availability Status */}
            <motion.div
              className="glass-card rounded-3xl p-6 text-center"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <div className="flex items-center justify-center gap-2 mb-3">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-green-400 font-medium">Available for Work</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Open to full-time opportunities and freelance projects
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
