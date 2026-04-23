'use server'

import { deleteBlog } from '@/lib/blogData'
import { cookies } from 'next/headers'
import { revalidatePath } from 'next/cache'

export async function deleteBlogAction(formData: FormData) {
    const authCookie = cookies().get('auth')
    if (!authCookie || authCookie.value !== 'true') {
        return { error: 'Unauthorized' }
    }

    const id = formData.get('id') as string
    if (!id) return { error: 'Missing ID' }

    deleteBlog(id)
    revalidatePath('/blog')
}
