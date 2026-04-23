import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import type { Metadata } from 'next'
import { Analytics } from "@vercel/analytics/next"

const inter = Inter({
    subsets: ['latin'],
    variable: '--font-inter',
    display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
    subsets: ['latin'],
    variable: '--font-space-grotesk',
    display: 'swap',
})

export const metadata: Metadata = {
    title: 'Manish Gupta | AI & Autonomous Systems Engineer | TiHAN IIT Hyderabad',
    description: 'Portfolio of Manish Gupta, Junior Research Fellow at TiHAN IIT Hyderabad, specializing in autonomous systems, ADAS development, machine learning, and computer vision. Featured projects include Suzuki Solio ADAS, E-Krishak, Secure Fleet Command & Control System.',
    keywords: ['Manish Gupta', 'TiHAN', 'IIT Hyderabad', 'ADAS', 'Autonomous Vehicles', 'Machine Learning', 'Computer Vision', 'Suzuki Solio', 'AI Engineer', 'Autonomous Systems'],
    authors: [{ name: 'Manish Gupta' }],
    creator: 'Manish Gupta',
    openGraph: {
        type: 'website',
        locale: 'en_US',
        url: 'https://manish-portfolio-iith.vercel.app',
        title: 'Manish Gupta | AI & Autonomous Systems Engineer',
        description: 'Junior Research Fellow at TiHAN IIT Hyderabad | ADAS Development | Machine Learning | Computer Vision',
        siteName: 'Manish Gupta Portfolio',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Manish Gupta | AI & Autonomous Systems Engineer',
        description: 'Junior Research Fellow at TiHAN IIT Hyderabad | ADAS Development | Machine Learning',
        creator: '@manish_gupta_in',
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
            <body className="font-sans">
                <Navbar />
                {children}
            </body>
        </html>
    )
}
