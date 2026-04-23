import fs from 'fs'
import path from 'path'

export interface BlogPost {
    id: string
    title: string
    content: string
    date: string
}

const dataFile = path.join(process.cwd(), 'data', 'blogs.json')

export function getBlogs(): BlogPost[] {
    try {
        if (!fs.existsSync(dataFile)) {
            return []
        }
        const data = fs.readFileSync(dataFile, 'utf8')
        return JSON.parse(data)
    } catch (e) {
        return []
    }
}

export function saveBlog(blog: BlogPost) {
    const blogs = getBlogs()
    blogs.unshift(blog)
    const dir = path.dirname(dataFile)
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true })
    }
    fs.writeFileSync(dataFile, JSON.stringify(blogs, null, 2))
}

export function deleteBlog(id: string) {
    const blogs = getBlogs()
    const filteredBlogs = blogs.filter(b => b.id !== id)
    fs.writeFileSync(dataFile, JSON.stringify(filteredBlogs, null, 2))
}
