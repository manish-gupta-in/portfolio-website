'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { certificates } from '@/lib/certificateData'

export default function CertificatesPage() {
    return (
        <main className="min-h-screen bg-gradient-to-br from-[#0a0a0f] via-[#1a1a2e] to-[#0f0f1e]">
            {/* Header */}
            <div className="section-padding pt-24 md:pt-32">
                <div className="max-w-7xl mx-auto">
                    <motion.h1
                        className="text-3xl md:text-5xl font-display font-bold mb-4"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        All <span className="gradient-text">Certificates</span>
                    </motion.h1>

                    <motion.p
                        className="text-sm md:text-lg text-gray-400 mb-12"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        {certificates.length} professional certifications, internships, and technical achievements
                    </motion.p>

                    {/* Certificates Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                        {certificates.map((cert, index) => (
                            <Link key={cert.id} href={`/certificates/${cert.id}`}>
                                <motion.div
                                    className="glass glass-hover rounded-xl p-2 md:p-4 cursor-pointer group h-full flex flex-col"
                                    initial={{ opacity: 0, y: 50 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: index * 0.05 }}
                                    whileHover={{ scale: 1.02 }}
                                >
                                    <div className="aspect-[4/3] relative mb-2 md:mb-3 rounded-lg overflow-hidden bg-white/5 flex-shrink-0">
                                        <Image
                                            src={`/certificates/${cert.image}`}
                                            alt={cert.title}
                                            fill
                                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                                            sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                                        />
                                    </div>
                                    <h3 className="text-xs md:text-sm font-semibold text-gray-200 line-clamp-2 mt-auto">
                                        {cert.title}
                                    </h3>
                                </motion.div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </main>
    )
}
