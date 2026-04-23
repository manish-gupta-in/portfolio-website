import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ChevronRight } from 'lucide-react'
import { getCertificateById, getCertificateIds, certificates } from '@/lib/certificateData'
import { Metadata } from 'next'

interface CertificatePageProps {
    params: {
        id: string
    }
}

export async function generateStaticParams() {
    return getCertificateIds().map((id) => ({
        id: id,
    }))
}

export async function generateMetadata({ params }: CertificatePageProps): Promise<Metadata> {
    const certificate = getCertificateById(params.id)

    if (!certificate) {
        return {
            title: 'Certificate Not Found',
        }
    }

    return {
        title: `${certificate.title} | Manish Gupta`,
    }
}

export default function CertificateDetailPage({ params }: CertificatePageProps) {
    const certificate = getCertificateById(params.id)

    if (!certificate) {
        notFound()
    }

    // Find next and previous certificates
    const currentIndex = certificates.findIndex(c => c.id === params.id)
    const nextCert = certificates[(currentIndex + 1) % certificates.length]
    const prevCert = certificates[(currentIndex - 1 + certificates.length) % certificates.length]

    return (
        <main className="min-h-screen bg-gradient-to-b from-[#0a0a0f] to-[#1a1a2e]">
            {/* Header Navigation */}
            <div className="pt-24 max-w-7xl mx-auto px-6">
                <Link
                    href="/certificates"
                    className="inline-flex items-center gap-2 text-gray-300 hover:text-primary-400 transition-colors"
                >
                    <ArrowLeft size={20} />
                    <span>Back to Certificates</span>
                </Link>
            </div>

            {/* Content Section */}
            <section className="pt-24 md:pt-32 pb-12 md:pb-16 px-4 md:px-6 flex flex-col items-center">
                <div className="max-w-5xl mx-auto w-full">
                    <h1 className="text-2xl md:text-3xl lg:text-4xl font-display font-bold mb-8 text-center text-gray-100">
                        {certificate.title}
                    </h1>

                    <div className="relative w-full max-w-4xl mx-auto h-[400px] md:h-[600px] lg:h-[800px] rounded-xl overflow-hidden glass p-4 flex items-center justify-center bg-black/50">
                        <div className="relative w-full h-full">
                            <Image
                                src={`/certificates/${certificate.image}`}
                                alt={certificate.title}
                                fill
                                className="object-contain"
                                priority
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Navigation Section */}
            <section className="py-12 md:py-16 px-4 md:px-6 border-t border-white/10 bg-black/20">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                        {/* Previous Certificate */}
                        <Link
                            href={`/certificates/${prevCert.id}`}
                            className="glass glass-hover p-5 md:p-6 rounded-xl border border-white/10 group min-h-[80px] flex flex-col justify-center"
                        >
                            <p className="text-xs md:text-sm text-gray-400 mb-1 md:mb-2">Previous</p>
                            <h3 className="text-lg md:text-xl font-display font-bold group-hover:text-primary-400 transition-colors line-clamp-1">
                                {prevCert.title}
                            </h3>
                        </Link>

                        {/* Next Certificate */}
                        <Link
                            href={`/certificates/${nextCert.id}`}
                            className="glass glass-hover p-5 md:p-6 rounded-xl border border-white/10 group text-right min-h-[80px] flex flex-col justify-center"
                        >
                            <p className="text-xs md:text-sm text-gray-400 mb-1 md:mb-2">Next</p>
                            <h3 className="text-lg md:text-xl font-display font-bold group-hover:text-primary-400 transition-colors line-clamp-1">
                                {nextCert.title}
                            </h3>
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    )
}
