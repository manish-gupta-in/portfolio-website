'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Briefcase, Award } from 'lucide-react'

interface ExperienceItem {
    role: string
    organization: string
    period: string
    type: 'work' | 'leadership'
    description: string[]
}

const experiences: ExperienceItem[] = [
    {
        role: 'Junior Research Assistant Fellow (JRAF)',
        organization: 'TiHAN, IIT Hyderabad',
        period: 'March 2025 - Present',
        type: 'work',
        description: [
            'Leading multi-sensor (LiDAR & Camera) annotation and dataset preparation across 30+ Indian cities',
            'Developed YOLO-based detection models on 108k+ images, achieving 90.7% mAP@0.5',
            'Designing secure SDR-based drone communication with USRP, AES/RSA encryption and FHSS anti-jamming',
        ],
    },
    {
        role: 'Associate Engineer (Surveillance Systems)',
        organization: 'Indus Towers, Gurgaon',
        period: 'September 2024 - February 2025',
        type: 'work',
        description: [
            'Monitored backend and surveillance systems ensuring high availability',
            'Optimized incident response workflows, reducing service downtime by 15%',
            'Maintained SLA compliance through cross-functional team coordination',
        ],
    },
    {
        role: 'Research Intern',
        organization: 'TiHAN, IIT Hyderabad',
        period: 'February 2024 - August 2024',
        type: 'work',
        description: [
            'Suzuki Solio Vehicle Project: Camera-based ADAS using ZED stereo cameras',
            'Developed YOLOv8 object detection and stereo vision pipelines on 68k images',
            'Worked on pedestrian intention detection system for Indian traffic scenarios',
        ],
    },
    {
        role: 'Machine Learning Intern',
        organization: 'Jindal Steel and Power, Raigarh',
        period: 'August 2023 - October 2023',
        type: 'work',
        description: [
            'Developed Safety Gear Violation Detection System using YOLO-based computer vision',
            'Trained models to improve detection accuracy under industrial conditions',
            'Presented results to stakeholders for workplace safety enhancement',
        ],
    },
    {
        role: 'IEEE Chairperson',
        organization: 'OPJU IEEE Student Branch',
        period: 'May 2023 - May 2024',
        type: 'leadership',
        description: [
            'Organized OTCON 3.0 and 4th OPJU International Technology Conference',
            'Managed IEEE events including international conferences and technical workshops',
            'Handled public social media profiles for IEEE outreach',
        ],
    },
    {
        role: 'Head Convenor',
        organization: 'Technorollix, OP Jindal University',
        period: 'September 2022 - June 2024',
        type: 'leadership',
        description: [
            'Managed team of 200+ people for Central India\'s largest tech fest (2 consecutive years)',
            'Organized 20+ technical and cultural events including hackathons',
            'Coordinated logistics, sponsorships, and participant engagement',
        ],
    },
]

export default function Experience() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-100px' })

    return (
        <section id="experience" className="section-padding bg-[#0a0a0f] relative" ref={ref}>
            <div className="max-w-4xl mx-auto">
                <motion.h2
                    className="text-3xl md:text-5xl font-display font-bold text-center mb-8 md:mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    My <span className="gradient-text">Journey</span>
                </motion.h2>

                <div className="relative">
                    {/* Timeline Line */}
                    <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 via-accent-purple to-accent-teal" />

                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            className={`relative mb-6 md:mb-12 ${index % 2 === 0 ? 'md:pr-1/2 md:text-right' : 'md:pl-1/2 md:ml-auto'
                                }`}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                        >
                            {/* Timeline Dot */}
                            <div
                                className={`absolute top-0 w-3 h-3 md:w-4 md:h-4 rounded-full bg-gradient-to-r from-primary-500 to-accent-purple
                ${index % 2 === 0 ? 'left-6 md:left-1/2 md:-translate-x-1/2' : 'left-6 md:left-1/2 md:-translate-x-1/2'}`}
                            >
                                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary-500 to-accent-purple animate-ping opacity-75" />
                            </div>

                            <div className="ml-12 md:ml-0">
                                <div className="glass glass-hover rounded-xl p-4 md:p-6">
                                    <div className="flex items-center gap-2 mb-1 md:mb-2">
                                        {exp.type === 'work' ? (
                                            <Briefcase className="text-primary-400" size={16} />
                                        ) : (
                                            <Award className="text-accent-purple" size={16} />
                                        )}
                                        <span className="text-xs md:text-sm text-gray-400">{exp.period}</span>
                                    </div>

                                    <h3 className="text-base md:text-xl font-display font-bold mb-1">{exp.role}</h3>
                                    <p className="text-sm md:text-base text-primary-400 font-semibold mb-2 md:mb-4">{exp.organization}</p>

                                    <ul className="space-y-1 md:space-y-2">
                                        {exp.description.map((item, i) => (
                                            <li key={i} className="flex items-start gap-2 text-gray-300 text-xs md:text-sm">
                                                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent-teal flex-shrink-0" />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
