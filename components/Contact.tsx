'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Mail, Linkedin, Github, Twitter, Instagram, Send, CheckCircle, AlertCircle } from 'lucide-react'

export default function Contact() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-100px' })

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    })
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
    const [errorMessage, setErrorMessage] = useState('')

    const socialLinks = [
        {
            icon: Linkedin,
            href: 'https://www.linkedin.com/in/manish-gupta-in/',
            label: 'LinkedIn',
            color: 'hover:text-[#0077B5]',
        },
        {
            icon: Github,
            href: 'https://github.com/manish-gupta-in',
            label: 'GitHub',
            color: 'hover:text-white',
        },
        {
            icon: Twitter,
            href: 'https://x.com/manish_gupta_in',
            label: 'Twitter',
            color: 'hover:text-[#1DA1F2]',
        },
        {
            icon: Instagram,
            href: 'https://www.instagram.com/manish_gpt__/',
            label: 'Instagram',
            color: 'hover:text-[#E4405F]',
        },
    ]

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setStatus('loading')
        setErrorMessage('')

        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    access_key: '113f4b09-15a9-4be1-a905-24c1e32c6c7f', // Web3Forms personal access key
                    name: formData.name,
                    email: formData.email,
                    subject: formData.subject || 'New message from Portfolio',
                    message: formData.message,
                    from_name: formData.name,
                    to_email: 'manishgupta9479@gmail.com',
                }),
            })

            const data = await response.json()

            if (data.success) {
                setStatus('success')
                setFormData({ name: '', email: '', subject: '', message: '' })
                setTimeout(() => setStatus('idle'), 5000)
            } else {
                setStatus('error')
                setErrorMessage(data.message || 'Failed to send message. Please try again.')
            }
        } catch (error) {
            setStatus('error')
            setErrorMessage('Network error. Please check your connection and try again.')
        }
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    return (
        <section id="contact" className="section-padding bg-black/30 relative" ref={ref}>
            <div className="max-w-4xl mx-auto">
                <motion.h2
                    className="text-2xl md:text-4xl lg:text-5xl font-display font-bold mb-3 md:mb-4 text-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    Get In <span className="gradient-text">Touch</span>
                </motion.h2>

                <motion.p
                    className="text-gray-400 mb-8 md:mb-12 text-sm md:text-lg text-center"
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    Interested in collaboration or have a question? Drop me a message!
                </motion.p>

                <motion.div
                    className="glass rounded-2xl p-4 md:p-12 mb-8 md:mb-12"
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    {/* Success Message */}
                    {status === 'success' && (
                        <div className="mb-6 p-4 bg-green-500/20 border border-green-500/50 rounded-xl flex items-center gap-3">
                            <CheckCircle className="text-green-400" size={24} />
                            <p className="text-green-300 text-sm md:text-base">Thank you! Your message has been sent successfully.</p>
                        </div>
                    )}

                    {/* Error Message */}
                    {status === 'error' && (
                        <div className="mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-xl flex items-center gap-3">
                            <AlertCircle className="text-red-400" size={24} />
                            <p className="text-red-300 text-sm md:text-base">{errorMessage}</p>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-3 md:space-y-6">
                        {/* Name Field */}
                        <div>
                            <label htmlFor="name" className="block text-xs md:text-sm font-medium text-gray-300 mb-1.5 md:mb-2">
                                Name *
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="w-full px-3 py-2.5 md:px-4 md:py-3 text-sm md:text-base bg-black/40 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20 transition-all"
                                placeholder="Your Name"
                            />
                        </div>

                        {/* Email Field */}
                        <div>
                            <label htmlFor="email" className="block text-xs md:text-sm font-medium text-gray-300 mb-1.5 md:mb-2">
                                Email *
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="w-full px-3 py-2.5 md:px-4 md:py-3 text-sm md:text-base bg-black/40 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20 transition-all"
                                placeholder="your.email@example.com"
                            />
                        </div>

                        {/* Subject Field */}
                        <div>
                            <label htmlFor="subject" className="block text-xs md:text-sm font-medium text-gray-300 mb-1.5 md:mb-2">
                                Subject
                            </label>
                            <input
                                type="text"
                                id="subject"
                                name="subject"
                                value={formData.subject}
                                onChange={handleChange}
                                className="w-full px-3 py-2.5 md:px-4 md:py-3 text-sm md:text-base bg-black/40 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20 transition-all"
                                placeholder="What's this about?"
                            />
                        </div>

                        {/* Message Field */}
                        <div>
                            <label htmlFor="message" className="block text-xs md:text-sm font-medium text-gray-300 mb-1.5 md:mb-2">
                                Message *
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                required
                                rows={6}
                                className="w-full px-3 py-2.5 md:px-4 md:py-3 text-sm md:text-base bg-black/40 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20 transition-all resize-none"
                                placeholder="Your message..."
                            />
                        </div>

                        {/* Submit Button */}
                        <motion.button
                            type="submit"
                            disabled={status === 'loading'}
                            className="w-full md:w-auto inline-flex items-center justify-center gap-2 md:gap-3 px-6 py-2.5 md:px-8 md:py-4 text-sm md:text-base bg-gradient-to-r from-primary-500 to-accent-purple rounded-full font-semibold hover:shadow-lg hover:shadow-primary-500/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                            whileHover={status !== 'loading' ? { scale: 1.02 } : {}}
                            whileTap={status !== 'loading' ? { scale: 0.98 } : {}}
                        >
                            {status === 'loading' ? (
                                <>
                                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                    </svg>
                                    <span>Sending...</span>
                                </>
                            ) : (
                                <>
                                    <Send size={20} />
                                    <span>Send Message</span>
                                </>
                            )}
                        </motion.button>
                    </form>

                    {/* Email Link */}
                    <div className="mt-8 pt-8 border-t border-white/10">
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 text-gray-400">
                            <Mail className="text-primary-400" size={20} />
                            <span className="text-sm">Or email directly:</span>
                            <a
                                href="mailto:manishgupta9479@gmail.com"
                                className="text-sm md:text-base font-medium gradient-text hover:opacity-80 transition-opacity"
                            >
                                manishgupta9479@gmail.com
                            </a>
                        </div>
                    </div>
                </motion.div>

                {/* Social Links */}
                <motion.div
                    className="flex justify-center gap-4 md:gap-6"
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.6, delay: 0.6 }}
                >
                    {socialLinks.map((social, index) => (
                        <motion.a
                            key={social.label}
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`p-3 md:p-4 glass glass-hover rounded-full text-gray-400 ${social.color} transition-all`}
                            whileHover={{ scale: 1.1, rotate: 5 }}
                            whileTap={{ scale: 0.95 }}
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.4, delay: 0.8 + index * 0.1 }}
                            aria-label={social.label}
                        >
                            <social.icon size={20} className="md:w-6 md:h-6" />
                        </motion.a>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
