import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Calendar } from 'lucide-react'
import { getBlogs } from '@/lib/blogData'
import { Metadata } from 'next'

interface BlogPostPageProps {
    params: {
        id: string
    }
}

export async function generateStaticParams() {
    return getBlogs().map((blog) => ({
        id: blog.id,
    }))
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
    const blogs = getBlogs()
    const blog = blogs.find(b => b.id === params.id)

    if (!blog) {
        return {
            title: 'Blog Post Not Found',
        }
    }

    return {
        title: `${blog.title} | Manish Gupta Blog`,
    }
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
    const blogs = getBlogs()
    const blog = blogs.find(b => b.id === params.id)

    if (!blog) {
        notFound()
    }

    return (
        <main className="min-h-screen bg-gradient-to-b from-[#0a0a0f] to-[#1a1a2e]">
            {/* Header Navigation */}
            <div className="pt-24 max-w-3xl mx-auto px-6">
                <Link
                    href="/blog"
                    className="inline-flex items-center gap-2 text-gray-400 hover:text-primary-400 transition-colors"
                >
                    <ArrowLeft size={20} />
                    <span>Back to Blog</span>
                </Link>
            </div>

            {/* Content Section */}
            <article className="pt-8 md:pt-12 pb-12 md:pb-16 px-4 md:px-6">
                <div className="max-w-3xl mx-auto">
                    <header className="mb-10 md:mb-14">
                        <h1 className="text-3xl md:text-5xl lg:text-6xl font-display font-bold mb-6 leading-tight">
                            {blog.title}
                        </h1>
                        <div className="flex items-center gap-2 text-gray-400">
                            <Calendar size={18} />
                            <time dateTime={blog.date} className="text-sm md:text-base">
                                {new Date(blog.date).toLocaleDateString('en-US', {
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric'
                                })}
                            </time>
                        </div>
                    </header>

                    <div 
                        className="prose prose-invert prose-lg md:prose-xl max-w-none prose-headings:font-display prose-a:text-primary-400 hover:prose-a:text-primary-300 prose-img:rounded-2xl"
                        dangerouslySetInnerHTML={{ __html: blog.content }}
                    />
                </div>
            </article>
        </main>
    )
}
