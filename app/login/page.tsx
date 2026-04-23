'use client'

import { useState } from 'react'
import { login } from './actions'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function LoginPage() {
    const [error, setError] = useState<string | null>(null)
    const [loading, setLoading] = useState(false)

    async function handleSubmit(formData: FormData) {
        setLoading(true)
        setError(null)
        const result = await login(formData)
        if (result?.error) {
            setError(result.error)
        }
        setLoading(false)
    }

    return (
        <main className="min-h-screen bg-gradient-to-br from-[#0a0a0f] via-[#1a1a2e] to-[#0f0f1e] flex flex-col justify-center items-center p-4">
            <div className="w-full max-w-md pt-20">
                <div className="glass p-8 rounded-2xl w-full">
                    <h1 className="text-3xl font-display font-bold mb-6 text-center">Admin Login</h1>
                    
                    {error && (
                        <div className="mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-xl text-red-300 text-sm">
                            {error}
                        </div>
                    )}
                    
                    <form action={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="id" className="block text-sm font-medium text-gray-300 mb-2">
                                Admin ID
                            </label>
                            <input
                                type="text"
                                id="id"
                                name="id"
                                required
                                className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20 transition-all"
                                placeholder="Enter admin ID"
                            />
                        </div>
                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">
                                Password
                            </label>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                required
                                className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20 transition-all"
                                placeholder="Enter admin password"
                            />
                        </div>
                        
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3 bg-gradient-to-r from-primary-500 to-accent-purple rounded-xl font-semibold hover:shadow-lg hover:shadow-primary-500/50 transition-all duration-300 disabled:opacity-50"
                        >
                            {loading ? 'Logging in...' : 'Login'}
                        </button>
                    </form>
                </div>
            </div>
        </main>
    )
}
