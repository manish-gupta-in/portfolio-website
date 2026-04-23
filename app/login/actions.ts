'use server'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

export async function login(formData: FormData) {
    const id = formData.get('id') as string
    const password = formData.get('password') as string
    
    const validId = process.env.ADMIN_ID
    const validPassword = process.env.ADMIN_PASSWORD
    
    if (!validId || !validPassword) {
        console.error("Missing ADMIN_ID or ADMIN_PASSWORD in environment variables")
        return { error: 'Server configuration error' }
    }

    if (id === validId && password === validPassword) {
        cookies().set('auth', 'true', { 
            httpOnly: true, 
            secure: process.env.NODE_ENV === 'production',
            path: '/',
            maxAge: 60 * 60 * 24 // 1 day
        })
        redirect('/blog/create')
    } else {
        return { error: 'Invalid ID or password' }
    }
}

export async function logout() {
    cookies().delete('auth')
    redirect('/blog')
}
