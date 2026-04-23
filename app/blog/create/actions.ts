'use server'

import { saveBlog } from '@/lib/blogData'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { cookies } from 'next/headers'

export async function createBlog(formData: FormData) {
    const authCookie = cookies().get('auth')
    if (!authCookie || authCookie.value !== 'true') {
        return { error: 'Unauthorized' }
    }

    const title = formData.get('title') as string
    const content = formData.get('content') as string
    
    if (!title || !content) {
        return { error: 'Title and content are required' }
    }
    
    const id = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') + '-' + Date.now()
    
    saveBlog({
        id,
        title,
        content,
        date: new Date().toISOString()
    })
    
    revalidatePath('/blog')
    redirect('/blog')
}
