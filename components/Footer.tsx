'use client'

import { Github, Linkedin, Twitter, Instagram, Heart } from 'lucide-react'

export default function Footer() {
    const currentYear = new Date().getFullYear()

    const socialLinks = [
        { icon: Linkedin, href: 'https://www.linkedin.com/in/manish-gupta-in/', label: 'LinkedIn' },
        { icon: Github, href: 'https://github.com/manish-gupta-in', label: 'GitHub' },
        { icon: Twitter, href: 'https://x.com/manish_gupta_in', label: 'Twitter' },
        { icon: Instagram, href: 'https://www.instagram.com/manish_gpt__/', label: 'Instagram' },
    ]

    return (
        <footer className="border-t border-white/10 bg-black/50">
            <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-12">
                <div className="grid md:grid-cols-3 gap-8 mb-8">
                    {/* Brand */}
                    <div>
                        <h3 className="text-2xl font-display font-bold gradient-text mb-2">Manish Gupta</h3>
                        <p className="text-gray-400 text-sm">
                            AI & Autonomous Systems Engineer
                        </p>
                        <p className="text-gray-500 text-sm mt-1">
                            Junior Research Fellow @ TiHAN, IIT Hyderabad
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-semibold mb-4">Quick Links</h4>
                        <div className="flex flex-col gap-2">
                            {['About', 'Projects', 'Experience', 'Skills', 'Certificates', 'Contact'].map((link) => (
                                <button
                                    key={link}
                                    onClick={() =>
                                        document.getElementById(link.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
                                    }
                                    className="text-gray-400 hover:text-primary-400 transition-colors text-left text-sm"
                                >
                                    {link}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Social Links */}
                    <div>
                        <h4 className="font-semibold mb-4">Connect</h4>
                        <div className="flex gap-4">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-2 glass glass-hover rounded-lg text-gray-400 hover:text-primary-400 transition-colors"
                                    aria-label={social.label}
                                >
                                    <social.icon size={20} />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-white/10">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
                        <p>© {currentYear} Manish Gupta. All rights reserved.</p>
                        <p className="flex items-center gap-2">
                            Built with <Heart size={16} className="text-red-500 fill-current" /> using Next.js & TailwindCSS
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    )
}
