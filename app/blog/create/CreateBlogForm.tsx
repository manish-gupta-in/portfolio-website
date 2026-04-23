'use client'

import { useState } from 'react'
import { createBlog } from './actions'
import RichTextEditor from '@/components/RichTextEditor'

export default function CreateBlogForm() {
    const [error, setError] = useState<string | null>(null)
    const [loading, setLoading] = useState(false)
    const [content, setContent] = useState('')

    async function handleSubmit(formData: FormData) {
        setLoading(true)
        setError(null)
        
        // Append rich text content to formData
        formData.append('content', content)
        
        const result = await createBlog(formData)
        if (result?.error) {
            setError(result.error)
        }
        setLoading(false)
    }

    return (
        <div className="glass p-6 md:p-8 rounded-2xl">
            {error && (
                <div className="mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-xl text-red-300 text-sm">
                    {error}
                </div>
            )}
            
            <form action={handleSubmit} className="space-y-6">
                <div>
                    <label htmlFor="title" className="block text-sm font-medium text-gray-300 mb-2">
                        Blog Title
                    </label>
                    <input
                        type="text"
                        id="title"
                        name="title"
                        required
                        className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20 transition-all"
                        placeholder="Enter blog title"
                    />
                </div>
                
                <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                        Content
                    </label>
                    <RichTextEditor content={content} onChange={setContent} />
                </div>
                
                <button
                    type="submit"
                    disabled={loading || !content.trim()}
                    className="w-full md:w-auto px-8 py-3 bg-gradient-to-r from-primary-500 to-accent-purple rounded-xl font-semibold hover:shadow-lg hover:shadow-primary-500/50 transition-all duration-300 disabled:opacity-50"
                >
                    {loading ? 'Publishing...' : 'Publish Post'}
                </button>
            </form>
        </div>
    )
}
