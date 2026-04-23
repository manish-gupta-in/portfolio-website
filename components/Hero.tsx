'use client'

import { Github, Linkedin, Twitter, Instagram, Mail, ArrowDown } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Hero() {
    const socialLinks = [
        { icon: Linkedin, href: 'https://www.linkedin.com/in/manish-gupta-in/', label: 'LinkedIn' },
        { icon: Github, href: 'https://github.com/manish-gupta-in', label: 'GitHub' },
        { icon: Twitter, href: 'https://x.com/manish_gupta_in', label: 'Twitter' },
        { icon: Instagram, href: 'https://www.instagram.com/manish_gpt__/', label: 'Instagram' },
        { icon: Mail, href: 'mailto:manishgupta9479@gmail.com', label: 'Email' },
    ]

    const scrollToSection = (id: string) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
            {/* Animated Background */}
            <div className="absolute inset-0 bg-gradient-mesh opacity-50" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]" />

            <div className="relative z-10 section-padding text-center max-w-5xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <motion.h1
                        className="text-3xl md:text-7xl lg:text-8xl font-display font-bold mb-4 md:mb-6"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <span className="gradient-text">Manish Gupta</span>
                    </motion.h1>

                    <motion.div
                        className="text-lg md:text-2xl lg:text-3xl font-medium mb-3 md:mb-4 text-gray-300"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        Autonomous Systems & Machine Learning Engineer
                    </motion.div>

                    <motion.div
                        className="text-sm md:text-lg text-gray-400 mb-6 md:mb-8"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                    >
                        Junior Research Fellow @ <span className="text-primary-400 font-semibold">TiHAN, IIT Hyderabad</span>
                    </motion.div>

                    <motion.div
                        className="flex flex-wrap gap-3 md:gap-4 justify-center mb-8 md:mb-12"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.8 }}
                    >
                        <button
                            onClick={() => scrollToSection('projects')}
                            className="px-6 py-2.5 md:px-8 md:py-3 text-sm md:text-base bg-gradient-to-r from-primary-500 to-accent-purple rounded-full font-semibold hover:shadow-lg hover:shadow-primary-500/50 transition-all duration-300 hover:scale-105"
                        >
                            View Projects
                        </button>
                        <button
                            onClick={() => scrollToSection('contact')}
                            className="px-6 py-2.5 md:px-8 md:py-3 text-sm md:text-base glass glass-hover rounded-full font-semibold transition-all duration-300 hover:scale-105"
                        >
                            Get in Touch
                        </button>
                    </motion.div>

                    {/* Social Links */}
                    <motion.div
                        className="flex gap-3 md:gap-4 justify-center mb-8 md:mb-12"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 1 }}
                    >
                        {socialLinks.map((social, index) => (
                            <motion.a
                                key={social.label}
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2.5 md:p-3 glass glass-hover rounded-full hover:text-primary-400 transition-colors"
                                whileHover={{ scale: 1.1, rotate: 5 }}
                                whileTap={{ scale: 0.95 }}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: 1 + index * 0.1 }}
                                aria-label={social.label}
                            >
                                <social.icon size={20} className="md:w-6 md:h-6" />
                            </motion.a>
                        ))}
                    </motion.div>

                    {/* Scroll Indicator */}
                    <motion.div
                        className="flex justify-center"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 1.5 }}
                    >
                        <motion.button
                            onClick={() => scrollToSection('about')}
                            className="text-gray-400 hover:text-primary-400 transition-colors"
                            animate={{ y: [0, 10, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                            aria-label="Scroll to about section"
                        >
                            <ArrowDown size={28} className="md:w-8 md:h-8" />
                        </motion.button>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    )
}
