"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Hero, About } from "../components/hero-about";
import { Skills } from "../components/skills";
import { Experience } from "../components/experience";
import { Projects } from "../components/projects";
import { Education } from "../components/education";
import { Contact } from "../components/contact";
import { Footer } from "../components/footer";
import ThemeToggle from "../components/theme-toggle";
import { useState, useEffect } from "react";
import { Menu, X, Home, User, Code, Briefcase, GraduationCap, FolderOpen, Mail } from "lucide-react";

export default function Page() {
  const [activeSection, setActiveSection] = useState("home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navigation = [
    { id: "home", label: "Home", icon: Home, href: "#" },
    { id: "about", label: "About", icon: User, href: "#about" },
    { id: "skills", label: "Skills", icon: Code, href: "#skills" },
    { id: "experience", label: "Experience", icon: Briefcase, href: "#experience" },
    { id: "projects", label: "Projects", icon: FolderOpen, href: "#projects" },
    { id: "education", label: "Education", icon: GraduationCap, href: "#education" },
    { id: "contact", label: "Contact", icon: Mail, href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    // Intersection Observer for active section detection
    const observerOptions = {
      root: null,
      rootMargin: '-10% 0px -70% 0px', // Trigger when section enters top 10% and leaves at 30% from bottom
      threshold: [0, 0.1, 0.5]
    };

    let visibleSections = new Set<string>();

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        const sectionId = entry.target.id;
        
        if (entry.isIntersecting) {
          visibleSections.add(sectionId);
        } else {
          visibleSections.delete(sectionId);
        }
      });

      // Get the topmost visible section
      if (visibleSections.size > 0) {
        const sectionsArray = Array.from(visibleSections);
        const navigationIds = navigation.map(nav => nav.id);
        
        // Find the first section in navigation order that's visible
        for (const navItem of navigationIds) {
          if (sectionsArray.includes(navItem)) {
            setActiveSection(navItem);
            break;
          }
        }
      }
      
      // Special case: if we're at the very top, always show home as active
      if (window.scrollY < 100) {
        setActiveSection('home');
      }
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    setTimeout(() => {
      navigation.forEach(navItem => {
        const element = document.getElementById(navItem.id);
        if (element) {
          observer.observe(element);
        }
      });
    }, 100);

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, [navigation]);

  const handleNavClick = (href: string, id: string) => {
    setActiveSection(id);
    setIsMobileMenuOpen(false);
    
    if (href === "#") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <main className="relative">
      {/* Theme Toggle */}
      <ThemeToggle />
      
      {/* Desktop Navigation */}
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled 
            ? 'glass-card backdrop-blur-md border-b border-white/10' 
            : 'bg-transparent'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <motion.div
              className="font-bold text-2xl gradient-text cursor-pointer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleNavClick("#", "home")}
            >
              BM
            </motion.div>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center space-x-1">
              {navigation.map((item, index) => (
                <motion.a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href, item.id);
                  }}
                  className={`relative px-4 py-2 rounded-2xl text-sm font-medium transition-all duration-300 flex items-center gap-2 ${
                    activeSection === item.id
                      ? 'text-blue-600 dark:text-blue-400'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <item.icon className="w-4 h-4" />
                  <span>{item.label}</span>
                  
                  {activeSection === item.id && (
                    <motion.div
                      className="absolute inset-0 glass-card rounded-2xl -z-10"
                      layoutId="activeNav"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </motion.a>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              className="lg:hidden glass-card w-10 h-10 rounded-2xl flex items-center justify-center"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <AnimatePresence mode="wait">
                {isMobileMenuOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X className="w-5 h-5" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu className="w-5 h-5" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Floating Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
            />
            
            <motion.div
              className="fixed top-20 right-4 z-50 lg:hidden"
              initial={{ opacity: 0, scale: 0.8, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: -20 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
            >
              <div className="glass-card rounded-3xl p-2 shadow-2xl min-w-[200px]">
                {navigation.map((item, index) => (
                  <motion.a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href, item.id);
                    }}
                    className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all duration-300 ${
                      activeSection === item.id
                        ? 'gradient-text glass-card shadow-md'
                        : 'text-muted-foreground hover:text-foreground hover:bg-white/5'
                    }`}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ scale: 1.02, x: 5 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <item.icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Page Sections */}
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Education />
      <Contact />
      <Footer />

      {/* Floating Navigation Dots (Hidden on mobile when menu is open) */}
      <motion.div
        className={`fixed right-6 top-1/2 -translate-y-1/2 z-30 hidden xl:block ${
          isMobileMenuOpen ? 'opacity-0' : 'opacity-100'
        } transition-opacity duration-300`}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1 }}
      >
        <div className="glass-card rounded-2xl p-3 space-y-3">
          {navigation.map((item) => (
            <motion.button
              key={item.id}
              onClick={() => handleNavClick(item.href, item.id)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                activeSection === item.id
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 scale-125'
                  : 'bg-white/30 hover:bg-white/50'
              }`}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              title={item.label}
            />
          ))}
        </div>
      </motion.div>
    </main>
  );
}