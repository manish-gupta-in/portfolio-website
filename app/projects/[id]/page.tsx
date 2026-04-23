import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, Github, ExternalLink, ChevronRight } from 'lucide-react'
import { getProjectById, getProjectIds, projects } from '@/lib/projectData'
import { Metadata } from 'next'

interface ProjectPageProps {
    params: {
        id: string
    }
}

export async function generateStaticParams() {
    return getProjectIds().map((id) => ({
        id: id,
    }))
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
    const project = getProjectById(params.id)

    if (!project) {
        return {
            title: 'Project Not Found',
        }
    }

    return {
        title: `${project.title} | Manish Gupta`,
        description: project.fullDescription,
    }
}

export default function ProjectDetailPage({ params }: ProjectPageProps) {
    const project = getProjectById(params.id)

    if (!project) {
        notFound()
    }

    // Find next and previous projects
    const currentIndex = projects.findIndex(p => p.id === params.id)
    const nextProject = projects[(currentIndex + 1) % projects.length]
    const prevProject = projects[(currentIndex - 1 + projects.length) % projects.length]

    return (
        <main className="min-h-screen bg-gradient-to-b from-[#0a0a0f] to-[#1a1a2e]">
            {/* Header Navigation */}
            <div className="pt-24 max-w-7xl mx-auto px-6">
                <Link
                    href="/#projects"
                    className="inline-flex items-center gap-2 text-gray-300 hover:text-primary-400 transition-colors"
                >
                    <ArrowLeft size={20} />
                    <span>Back to Projects</span>
                </Link>
            </div>

            {/* Hero Section */}
            <section className="pt-24 md:pt-32 pb-12 md:pb-16 px-4 md:px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
                        {/* Project Info */}
                        <div>
                            <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-bold mb-4 md:mb-6">
                                {project.title}
                            </h1>
                            <p className="text-lg md:text-xl text-gray-300 mb-6 md:mb-8 leading-relaxed">
                                {project.fullDescription}
                            </p>

                            {/* Tech Stack */}
                            <div className="mb-6 md:mb-8">
                                <h3 className="text-xs md:text-sm font-semibold text-primary-400 uppercase tracking-wider mb-3 md:mb-4">
                                    Technology Stack
                                </h3>
                                <div className="flex flex-wrap gap-2 md:gap-3">
                                    {project.techStack.map((tech) => (
                                        <span
                                            key={tech}
                                            className="px-3 md:px-4 py-1.5 md:py-2 text-xs md:text-sm font-medium bg-primary-500/20 text-primary-300 rounded-full border border-primary-500/30"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Links */}
                            <div className="flex flex-wrap gap-4">
                                {project.github && (
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn-primary inline-flex items-center gap-2"
                                    >
                                        <Github size={20} />
                                        <span>View Source Code</span>
                                    </a>
                                )}
                                {project.liveDemo && (
                                    <a
                                        href={project.liveDemo}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn-secondary inline-flex items-center gap-2"
                                    >
                                        <ExternalLink size={20} />
                                        <span>Live Demo</span>
                                    </a>
                                )}
                            </div>
                        </div>

                        {/* Project Image */}
                        <div className="relative h-[300px] md:h-[400px] lg:h-[500px] rounded-2xl overflow-hidden glass">
                            <Image
                                src={project.image}
                                alt={project.title}
                                fill
                                className="object-cover"
                                priority
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f]/60 to-transparent" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Key Features */}
            <section className="py-12 md:py-16 px-4 md:px-6">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-display font-bold mb-6 md:mb-8">
                        Key <span className="gradient-text">Features</span>
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6">
                        {project.features.map((feature, index) => (
                            <div
                                key={index}
                                className="glass p-3 md:p-6 rounded-xl border border-white/10 hover:border-primary-500/30 transition-colors"
                            >
                                <div className="flex items-start gap-2 md:gap-4">
                                    <div className="w-5 h-5 md:w-8 md:h-8 rounded-lg bg-primary-500/20 flex items-center justify-center flex-shrink-0 mt-0.5 md:mt-1">
                                        <ChevronRight className="text-primary-400" size={14} />
                                    </div>
                                    <p className="text-xs md:text-base text-gray-300 leading-relaxed">{feature}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Technical Details */}
            <section className="py-12 md:py-16 px-4 md:px-6 bg-black/30">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-display font-bold mb-6 md:mb-8">
                        Technical <span className="gradient-text">Implementation</span>
                    </h2>
                    <div className="glass p-5 md:p-8 rounded-2xl">
                        <p className="text-gray-300 text-base md:text-lg leading-relaxed">
                            {project.technicalDetails}
                        </p>
                    </div>
                </div>
            </section>

            {/* Challenges */}
            <section className="py-12 md:py-16 px-4 md:px-6">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-display font-bold mb-6 md:mb-8">
                        Challenges <span className="gradient-text">Overcome</span>
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6">
                        {project.challenges.map((challenge, index) => (
                            <div
                                key={index}
                                className="glass p-3 md:p-6 rounded-xl border border-white/10"
                            >
                                <div className="w-7 h-7 md:w-10 md:h-10 rounded-full bg-accent-orange/20 flex items-center justify-center mb-2 md:mb-4">
                                    <span className="text-accent-orange font-bold text-xs md:text-base">{index + 1}</span>
                                </div>
                                <p className="text-xs md:text-base text-gray-300">{challenge}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Outcomes */}
            <section className="py-12 md:py-16 px-4 md:px-6 bg-black/30">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-display font-bold mb-6 md:mb-8">
                        Results & <span className="gradient-text">Impact</span>
                    </h2>
                    <div className="space-y-3 md:space-y-4">
                        {project.outcomes.map((outcome, index) => (
                            <div
                                key={index}
                                className="glass p-4 md:p-6 rounded-xl border-l-4 border-accent-teal"
                            >
                                <p className="text-sm md:text-base lg:text-lg text-gray-300">{outcome}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Project Navigation */}
            <section className="py-12 md:py-16 px-4 md:px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                        {/* Previous Project */}
                        <Link
                            href={`/projects/${prevProject.id}`}
                            className="glass glass-hover p-5 md:p-6 rounded-xl border border-white/10 group min-h-[80px] flex flex-col justify-center"
                        >
                            <p className="text-xs md:text-sm text-gray-400 mb-1 md:mb-2">Previous Project</p>
                            <h3 className="text-lg md:text-xl font-display font-bold group-hover:text-primary-400 transition-colors">
                                {prevProject.title}
                            </h3>
                        </Link>

                        {/* Next Project */}
                        <Link
                            href={`/projects/${nextProject.id}`}
                            className="glass glass-hover p-5 md:p-6 rounded-xl border border-white/10 group text-right min-h-[80px] flex flex-col justify-center"
                        >
                            <p className="text-xs md:text-sm text-gray-400 mb-1 md:mb-2">Next Project</p>
                            <h3 className="text-lg md:text-xl font-display font-bold group-hover:text-primary-400 transition-colors">
                                {nextProject.title}
                            </h3>
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    )
}
