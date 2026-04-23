'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export default function About() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-100px' })

    const highlights = [
        'Junior Research Assistant Fellow at TiHAN, IIT Hyderabad',
        'Built large-scale datasets (108k+ images) achieving 90.7% mAP@0.5',
        'Suzuki Solio ADAS: ZED camera-based perception system',
        'SDR-based secure drone communication with FHSS anti-jamming',
        'Best Student Performer & Naveen Jindal Scholarship recipient',
        'Former Associate Engineer at Indus Towers',
    ]

    return (
        <section id="about" className="section-padding bg-[#0a0a0f] relative" ref={ref}>
            <div className="max-w-6xl mx-auto">
                <motion.h2
                    className="text-3xl md:text-5xl font-display font-bold text-center mb-8 md:mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    About <span className="gradient-text">Me</span>
                </motion.h2>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Profile Image */}
                    <motion.div
                        className="flex justify-center"
                        initial={{ opacity: 0, x: -50 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <div className="relative">
                            <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-accent-purple rounded-2xl blur-xl opacity-50" />
                            <div className="relative glass rounded-2xl p-2 hover:scale-105 transition-transform duration-300">
                                <Image
                                    src="/images/profile_pic.jpg"
                                    alt="Manish Gupta - Profile Picture"
                                    width={400}
                                    height={400}
                                    className="rounded-xl"
                                    priority
                                />
                            </div>
                        </div>
                    </motion.div>

                    {/* About Content */}
                    <motion.div
                        className="space-y-6"
                        initial={{ opacity: 0, x: 50 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        <p className="text-sm md:text-lg text-gray-300 leading-relaxed">
                            I'm an <span className="text-primary-400 font-semibold">Autonomous Systems & Machine Learning Engineer</span> with
                            hands-on experience in computer vision, multi-sensor perception, and secure SDR-based communication systems.
                            Currently working as a <span className="text-accent-purple font-semibold">Junior Research Assistant Fellow</span> at
                            TiHAN, IIT Hyderabad, contributing to perception pipelines and applied research for intelligent mobility systems.
                        </p>

                        <p className="text-sm md:text-lg text-gray-300 leading-relaxed">
                            Proven expertise in building large-scale datasets <span className="text-accent-teal font-semibold">(100k+ images)</span> and
                            training YOLO-based object detection models, achieving <span className="font-semibold">90.7% mAP</span> on custom datasets.
                            I worked on the <span className="text-primary-400 font-semibold">Suzuki Solio Vehicle Project</span> developing camera-based
                            ADAS using ZED stereo cameras, and currently designing secure SDR-based drone communication systems with FHSS
                            and encrypted links for anti-jamming resilience.
                        </p>

                        <div className="space-y-2 md:space-y-3 mt-6 md:mt-8">
                            {highlights.map((highlight, index) => (
                                <motion.div
                                    key={index}
                                    className="flex items-start gap-3"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                                    transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                                >
                                    <div className="mt-1.5 w-2 h-2 rounded-full bg-gradient-to-r from-primary-500 to-accent-purple flex-shrink-0" />
                                    <p className="text-xs md:text-base text-gray-300">{highlight}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
