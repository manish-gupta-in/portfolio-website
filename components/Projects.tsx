'use client'

import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Github, ExternalLink } from 'lucide-react'
import { projects } from '@/lib/projectData'

export default function Projects() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-100px' })
    const router = useRouter()

    return (
        <section id="projects" className="section-padding bg-black/30 relative" ref={ref}>
            <div className="max-w-7xl mx-auto">
                <motion.h2
                    className="text-4xl md:text-5xl font-display font-bold text-center mb-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    Featured <span className="gradient-text">Projects</span>
                </motion.h2>

                <motion.p
                    className="text-center text-gray-400 mb-16 max-w-2xl mx-auto"
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    Exploration of AI, autonomous systems, and full-stack development
                </motion.p>

                <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-2 gap-4 md:gap-8 [&>*:nth-last-child(1):nth-child(odd)]:col-span-2 [&>*:nth-last-child(1):nth-child(odd)]:max-w-[50%] [&>*:nth-last-child(1):nth-child(odd)]:mx-auto md:[&>*:nth-last-child(1):nth-child(odd)]:col-span-1 md:[&>*:nth-last-child(1):nth-child(odd)]:max-w-none">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            className="glass glass-hover rounded-2xl overflow-hidden group h-full cursor-pointer"
                            initial={{ opacity: 0, y: 50 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            onClick={() => router.push(`/projects/${project.id}`)}
                        >
                            {/* Project Image */}
                            <div className="relative h-32 md:h-64 overflow-hidden">
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] to-transparent opacity-60" />
                            </div>

                            {/* Project Content */}
                            <div className="p-3 md:p-6">
                                <h3 className="text-base md:text-2xl font-display font-bold mb-2 md:mb-3 group-hover:text-primary-400 transition-colors">
                                    {project.title}
                                </h3>

                                <p className="text-xs md:text-base text-gray-300 mb-2 md:mb-4 line-clamp-2 md:line-clamp-3">{project.description}</p>

                                {/* Tech Stack */}
                                <div className="flex flex-wrap gap-1 md:gap-2 mb-2 md:mb-4">
                                    {project.techStack.map((tech) => (
                                        <span
                                            key={tech}
                                            className="px-2 py-0.5 md:px-3 md:py-1 text-[10px] md:text-xs font-medium bg-primary-500/20 text-primary-300 rounded-full border border-primary-500/30"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                {/* Links */}
                                <div className="flex gap-4">
                                    {project.github && (
                                        <a
                                            href={project.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            onClick={(e) => e.stopPropagation()}
                                            className="flex items-center gap-2 text-sm text-gray-400 hover:text-primary-400 transition-colors"
                                        >
                                            <Github size={18} />
                                            <span>View Code</span>
                                        </a>
                                    )}
                                    {project.liveDemo && (
                                        <a
                                            href={project.liveDemo}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            onClick={(e) => e.stopPropagation()}
                                            className="flex items-center gap-2 text-sm text-gray-400 hover:text-accent-teal transition-colors"
                                        >
                                            <ExternalLink size={18} />
                                            <span>Live Demo</span>
                                        </a>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section >
    )
}
