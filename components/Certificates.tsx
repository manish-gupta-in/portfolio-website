'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

const certificates = [
    'bootcamp certi.png',
    'certificate_20221001558329.png',
    'Certificate-6b5975c1fe324250b3a69f54c774750a.png',
    'Certificate_FDP_Malware_Analysis_Data_Science_NITP_40 (1).png',
    'Certificate for Manish Gupta for _OPJU National Cyber Securit..._.png',
    'Certificate of Participation Manish Gupta _ Masterclass Session 3.png',
    'Co_Convenor_Technorollix.jpg',
    'Completion Certificate AI for Students_ Build Your our Own Generative AI Model_.png',
    'Crypto University Participation Certificate_Manish Gupta.png',
    'FICE INTEL Certi - Data Science Using Python Programming.png',
    'IEEE_OTCON_Volunteer_Manish Gupta.png',
    'Internet_of_Things_IoT.png',
    'Introduction_to_Cybersecurity_Badge20230703-28-d9z8rs.png',
    'IPR_EVENT.png',
    'Manish Gupta_Certificate_Bharat_Intern.png',
    'Manish_Gupta_JSPL_Internship_Certificate.png',
    'Manish_Gupta_MEMIEEE500.png',
    'Participation Certificate AI for Students_ Build Your our Own Generative AI Model_.png',
    'Prodigy_Internship_Certificate.png',
    'Webinar_Certificate (6184).png',
]

export default function Certificates() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-100px' })
    const [selectedCert, setSelectedCert] = useState<string | null>(null)
    const [currentIndex, setCurrentIndex] = useState(0)
    const [isAutoPlaying, setIsAutoPlaying] = useState(true)
    const [isMobile, setIsMobile] = useState(false)

    // Responsive items per slide: 2 on mobile, 4 on desktop
    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768)
        checkMobile()
        window.addEventListener('resize', checkMobile)
        return () => window.removeEventListener('resize', checkMobile)
    }, [])

    const itemsPerSlide = isMobile ? 2 : 4

    useEffect(() => {
        if (!isAutoPlaying) return

        const interval = setInterval(() => {
            setCurrentIndex((prev) =>
                prev + itemsPerSlide >= certificates.length ? 0 : prev + itemsPerSlide
            )
        }, 4000) // Auto-slide every 4 seconds

        return () => clearInterval(interval)
    }, [isAutoPlaying])

    const handlePrevious = () => {
        setIsAutoPlaying(false)
        setCurrentIndex((prev) =>
            prev === 0 ? Math.max(0, certificates.length - itemsPerSlide) : Math.max(0, prev - itemsPerSlide)
        )
    }

    const handleNext = () => {
        setIsAutoPlaying(false)
        setCurrentIndex((prev) =>
            prev + itemsPerSlide >= certificates.length ? 0 : prev + itemsPerSlide
        )
    }

    const getCertName = (filename: string) => {
        return filename.replace(/\.(pdf|jpg|jpeg|png)$/i, '').replace(/_/g, ' ')
    }

    const visibleCertificates = certificates.slice(currentIndex, currentIndex + itemsPerSlide)
    const totalSlides = Math.ceil(certificates.length / itemsPerSlide)
    const currentSlide = Math.floor(currentIndex / itemsPerSlide) + 1

    return (
        <section id="certificates" className="section-padding bg-[#0a0a0f] relative overflow-hidden" ref={ref}>
            <div className="max-w-7xl mx-auto">
                <motion.h2
                    className="text-4xl md:text-5xl font-display font-bold text-center mb-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    Certificates & <span className="gradient-text">Achievements</span>
                </motion.h2>

                <motion.p
                    className="text-center text-gray-400 mb-12 max-w-2xl mx-auto"
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    Professional certifications, internships, and technical achievements
                </motion.p>

                {/* Carousel Container */}
                <div className="relative">
                    {/* Certificates Carousel */}
                    <div className="relative min-h-[220px] md:min-h-[400px]">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentIndex}
                                className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4"
                                initial={{ opacity: 0, x: 100 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -100 }}
                                transition={{ duration: 0.5 }}
                            >
                                {visibleCertificates.map((cert, index) => (
                                    <motion.div
                                        key={cert}
                                        className="glass glass-hover rounded-xl p-2 md:p-4 cursor-pointer group"
                                        onClick={() => setSelectedCert(cert)}
                                        whileHover={{ scale: 1.02 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <div className="aspect-[4/3] relative mb-2 md:mb-3 rounded-lg overflow-hidden bg-white/5">
                                            <Image
                                                src={`/certificates/${cert}`}
                                                alt={getCertName(cert)}
                                                fill
                                                className="object-contain p-2"
                                                sizes="(max-width: 768px) 100vw, 33vw"
                                            />
                                        </div>
                                        <p className="text-[10px] md:text-xs text-center text-gray-300 line-clamp-2 group-hover:text-primary-400 transition-colors">
                                            {getCertName(cert)}
                                        </p>
                                    </motion.div>
                                ))}
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Navigation Buttons */}
                    <button
                        onClick={handlePrevious}
                        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 p-3 glass glass-hover rounded-full hover:bg-white/20 transition-all"
                        aria-label="Previous certificates"
                    >
                        <ChevronLeft size={24} />
                    </button>

                    <button
                        onClick={handleNext}
                        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 p-3 glass glass-hover rounded-full hover:bg-white/20 transition-all"
                        aria-label="Next certificates"
                    >
                        <ChevronRight size={24} />
                    </button>
                </div>

                {/* Slide Indicators */}
                <div className="flex justify-center items-center gap-4 mt-2 md:mt-6">
                    <span className="text-sm text-gray-400">
                        {currentSlide} / {totalSlides}
                    </span>
                    <div className="flex gap-2">
                        {Array.from({ length: totalSlides }).map((_, index) => (
                            <button
                                key={index}
                                onClick={() => {
                                    setIsAutoPlaying(false)
                                    setCurrentIndex(index * itemsPerSlide)
                                }}
                                className={`h-2 rounded-full transition-all ${index === currentSlide - 1
                                    ? 'w-8 bg-primary-400'
                                    : 'w-2 bg-gray-600 hover:bg-gray-500'
                                    }`}
                                aria-label={`Go to slide ${index + 1}`}
                            />
                        ))}
                    </div>
                    <button
                        onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                        className="text-xs text-gray-400 hover:text-primary-400 transition-colors"
                    >
                        {isAutoPlaying ? 'Pause' : 'Play'}
                    </button>
                </div>

                {/* View All Button */}
                <div className="flex justify-center mt-2 md:mt-6">
                    <Link
                        href="/certificates"
                        className="inline-flex items-center gap-2 px-6 py-2.5 md:px-8 md:py-3 text-sm md:text-base bg-gradient-to-r from-primary-500 to-accent-purple rounded-full font-semibold hover:shadow-lg hover:shadow-primary-500/50 transition-all duration-300 hover:scale-105"
                    >
                        View All Certificates
                    </Link>
                </div>

                {/* Certificate Modal */}
                {selectedCert && (
                    <div
                        className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
                        onClick={() => setSelectedCert(null)}
                    >
                        <button
                            className="absolute top-4 right-4 p-2 glass rounded-full hover:bg-white/20 transition-colors"
                            onClick={() => setSelectedCert(null)}
                        >
                            <X size={24} />
                        </button>
                        <div className="max-w-5xl w-full glass rounded-2xl p-6" onClick={(e) => e.stopPropagation()}>
                            <h3 className="text-xl font-display font-bold mb-4 text-center">
                                {getCertName(selectedCert)}
                            </h3>
                            <div className="aspect-[4/3] relative bg-white/5 rounded-lg overflow-hidden">
                                <Image
                                    src={`/certificates/${selectedCert}`}
                                    alt={getCertName(selectedCert)}
                                    fill
                                    className="object-contain"
                                />
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    )
}
