import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import CreateBlogForm from './CreateBlogForm'
import { logout } from '@/app/login/actions'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function CreateBlogPage() {
    const authCookie = cookies().get('auth')
    
    if (!authCookie || authCookie.value !== 'true') {
        redirect('/login')
    }

    return (
        <main className="min-h-screen bg-gradient-to-b from-[#0a0a0f] to-[#1a1a2e] pt-24 pb-12 px-4">
            <div className="max-w-4xl mx-auto">
                <Link
                    href="/blog"
                    className="inline-flex items-center gap-2 text-gray-400 hover:text-primary-400 transition-colors mb-8"
                >
                    <ArrowLeft size={20} />
                    <span>Back to Blog</span>
                </Link>
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl md:text-4xl font-display font-bold">Create New <span className="gradient-text">Post</span></h1>
                    <form action={logout}>
                        <button type="submit" className="text-red-400 hover:text-red-300 px-4 py-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 transition-colors border border-red-500/20">
                            Logout
                        </button>
                    </form>
                </div>
                
                <CreateBlogForm />
            </div>
        </main>
    )
}
