import Link from 'next/link'
import { ArrowLeft, Calendar, PenSquare, ArrowRight } from 'lucide-react'
import { getBlogs } from '@/lib/blogData'
import { cookies } from 'next/headers'
import DeleteBlogButton from '@/components/DeleteBlogButton'

export default function BlogPage() {
    const blogs = getBlogs()
    const authCookie = cookies().get('auth')
    const isLoggedIn = authCookie && authCookie.value === 'true'

    return (
        <main className="min-h-screen bg-gradient-to-br from-[#0a0a0f] via-[#1a1a2e] to-[#0f0f1e] pt-24 pb-12 px-4">
            <div className="max-w-5xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-12">
                    <div>
                        <h1 className="text-3xl md:text-5xl font-display font-bold">
                            My <span className="gradient-text">Blog</span>
                        </h1>
                    </div>
                    
                    <Link
                        href={isLoggedIn ? "/blog/create" : "/login"}
                        className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full transition-colors"
                    >
                        <PenSquare size={18} />
                        <span>{isLoggedIn ? 'Create New Post' : 'Admin Login'}</span>
                    </Link>
                </div>

                {blogs.length === 0 ? (
                    <div className="glass p-12 rounded-2xl text-center border border-white/10">
                        <p className="text-gray-400 text-lg">No blog posts yet. Check back soon!</p>
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 gap-6">
                        {blogs.map((blog) => (
                            <Link href={`/blog/${blog.id}`} key={blog.id} className="relative block h-full">
                                <article className="glass glass-hover p-6 md:p-8 rounded-2xl border border-white/10 h-full flex flex-col group relative z-10">
                                    {isLoggedIn && <DeleteBlogButton id={blog.id} />}
                                    <h2 className="text-2xl font-bold mb-3 group-hover:text-primary-400 transition-colors line-clamp-2 pr-10">{blog.title}</h2>
                                    <div className="flex items-center gap-2 text-gray-400 text-sm mb-6">
                                        <Calendar size={16} />
                                        <time dateTime={blog.date}>
                                            {new Date(blog.date).toLocaleDateString('en-US', {
                                                year: 'numeric',
                                                month: 'long',
                                                day: 'numeric'
                                            })}
                                        </time>
                                    </div>
                                    <div 
                                        className="text-gray-300 line-clamp-3 mb-6 flex-1 prose prose-invert prose-sm"
                                        dangerouslySetInnerHTML={{ __html: blog.content }}
                                    />
                                    <div className="inline-flex items-center gap-2 text-primary-400 font-semibold group-hover:gap-3 transition-all">
                                        Read More <ArrowRight size={18} />
                                    </div>
                                </article>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </main>
    )
}
