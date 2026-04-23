'use client'

import { deleteBlogAction } from '@/app/blog/actions'
import { Trash2 } from 'lucide-react'
import { useState } from 'react'

export default function DeleteBlogButton({ id }: { id: string }) {
    const [isDeleting, setIsDeleting] = useState(false)

    const handleDelete = async (e: React.MouseEvent) => {
        e.preventDefault()
        e.stopPropagation()
        if (!confirm('Are you sure you want to delete this post?')) return
        
        setIsDeleting(true)
        const formData = new FormData()
        formData.append('id', id)
        await deleteBlogAction(formData)
        setIsDeleting(false)
    }

    return (
        <button
            onClick={handleDelete}
            disabled={isDeleting}
            className="absolute top-4 right-4 p-2 bg-red-500/10 text-red-400 hover:bg-red-500/30 rounded-lg transition-colors z-20"
            aria-label="Delete post"
        >
            <Trash2 size={18} />
        </button>
    )
}
