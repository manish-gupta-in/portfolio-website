'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import {
    Brain, Eye, Car, Shield, Code2, Database,
    Cpu, Container, Smartphone, Wrench
} from 'lucide-react'

interface SkillCategory {
    category: string
    icon: any
    skills: string[]
    color: string
}

const skillCategories: SkillCategory[] = [
    {
        category: 'AI & Computer Vision',
        icon: Eye,
        skills: ['YOLO', 'OpenCV', 'Deep Learning', 'Object Detection', 'Image Segmentation'],
        color: 'from-primary-500 to-primary-600',
    },
    {
        category: 'Autonomous Systems & Perception',
        icon: Car,
        skills: ['ADAS', 'Stereo Vision', 'Object Tracking', 'LiDAR Annotation', 'Multi-sensor Fusion'],
        color: 'from-accent-purple to-pink-500',
    },
    {
        category: 'SDR & Drone Communication',
        icon: Shield,
        skills: ['USRP (B200/B210)', 'bladeRF', 'GNU Radio', 'FHSS', 'MAVLink Protocol'],
        color: 'from-red-500 to-orange-500',
    },
    {
        category: 'Programming & ML',
        icon: Brain,
        skills: ['Python', 'NumPy', 'Pandas', 'Matplotlib', 'Machine Learning'],
        color: 'from-accent-teal to-green-500',
    },
    {
        category: 'Hardware & Edge Deployment',
        icon: Cpu,
        skills: ['NVIDIA Jetson (Nano, Orin)', 'Intel NUC', 'Real-time Inference', 'Firmware Flashing'],
        color: 'from-yellow-500 to-amber-500',
    },
    {
        category: 'Tools & Platforms',
        icon: Wrench,
        skills: ['Linux', 'Docker', 'GitHub', 'VS Code', 'MySQL'],
        color: 'from-blue-500 to-cyan-500',
    },
]

export default function Skills() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-100px' })

    return (
        <section id="skills" className="section-padding bg-black/30 relative" ref={ref}>
            <div className="max-w-6xl mx-auto">
                <motion.h2
                    className="text-4xl md:text-5xl font-display font-bold text-center mb-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    Skills & <span className="gradient-text">Technologies</span>
                </motion.h2>

                <motion.p
                    className="text-center text-gray-400 mb-16 max-w-2xl mx-auto"
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    Technical expertise across AI, autonomous systems, and full-stack development
                </motion.p>

                <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                    {skillCategories.map((category, index) => (
                        <motion.div
                            key={category.category}
                            className="glass glass-hover rounded-xl p-3 md:p-6"
                            initial={{ opacity: 0, y: 50 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                        >
                            <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-4">
                                <div className={`p-2 md:p-3 rounded-lg bg-gradient-to-r ${category.color}`}>
                                    <category.icon size={16} className="text-white md:w-6 md:h-6" />
                                </div>
                                <h3 className="font-display font-bold text-xs md:text-lg">{category.category}</h3>
                            </div>

                            <div className="flex flex-wrap gap-1 md:gap-2">
                                {category.skills.map((skill) => (
                                    <span
                                        key={skill}
                                        className="px-2 py-1 md:px-3 md:py-1.5 text-[10px] md:text-sm bg-white/5 hover:bg-white/10 rounded-lg border border-white/10 hover:border-white/20 transition-all cursor-default"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
