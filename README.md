# Portfolio

Professional portfolio website showcasing AI, Autonomous Systems, and Machine Learning engineering work.

**Live Demo:** [[find here](https://manish-portfolio-iith.vercel.app/)]

## About

This is the portfolio website for **Manish Gupta**, Junior Research Assistant Fellow at TiHAN, IIT Hyderabad, specializing in autonomous systems, ADAS development, machine learning, and computer vision.

## Features

- ⚡ Lightning-fast Next.js 14 with App Router
- 🎨 Modern dark mode with glassmorphism effects
- 📱 Fully responsive design
- 🔍 SEO optimized for maximum visibility
- 🎭 Smooth animations with Framer Motion
- 🚀 Optimized for Vercel deployment
- 🎓 **Dedicated Certificate Pages**: Individual pages for each certificate with easy navigation.
- 📝 **Rich-Text Blog System**: Integrated Markdown/WYSIWYG editor for publishing articles directly from the website.

## Tech Stack

- **Framework:** Next.js 14
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Fonts:** Inter & Space Grotesk (Google Fonts)
- **Language:** TypeScript
- **Rich Text:** Tiptap Editor

## Managing the Blog (Admin)

The website features a built-in blogging system with a rich-text editor (Tiptap) that supports text formatting, lists, and images.

### How to Add a New Blog Post

1. Navigate to the login page at `yourwebsite.com/login` (or `/login` locally).
2. Enter your admin credentials. *(Note: You must set `ADMIN_ID` and `ADMIN_PASSWORD` in your `.env.local` file or Vercel Environment Variables. See the Setup section below.)*
3. Upon successful login, you will be redirected to the **Create Post** dashboard (`/blog/create`).
4. Enter your blog title and use the rich text editor to write your content. You can click the image icon to embed images via URL.
5. Click **Publish Post**. The new blog will immediately appear on the `/blog` page for everyone to read!

### Viewing and Deleting Blogs
Anyone can visit the `/blog` page to view the list of published posts. Clicking "Read More" on any post will take them to a dedicated reading page (`/blog/[id]`). 
If you are logged in as an admin, a red **Delete (Trash)** button will appear on each blog post allowing you to easily remove it.

## Getting Started

First, install the dependencies:

```bash
npm install
```

**Set up your environment variables:**
Create a `.env.local` file in the root of your project and add your admin credentials to secure your blog:
```env
ADMIN_ID=your_chosen_admin_id
ADMIN_PASSWORD=your_secure_password
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

├── components/
│   ├── Hero.tsx             # Hero section
│   ├── About.tsx            # About section
│   ├── Projects.tsx         # Projects showcase
│   ├── Experience.tsx       # Experience timeline
│   ├── Skills.tsx           # Skills grid
│   ├── Certificates.tsx     # Certificates carousel
│   ├── Contact.tsx          # Contact section
│   ├── Navbar.tsx           # Navigation
│   └── Footer.tsx           # Footer
└── public/
    ├── images/              # Project images
    └── certificates/        # Certificate images
```

## Key Sections

### Projects

- **Suzuki Solio ADAS** - Camera-based perception using ZED stereo cameras
- **Secure Fleet Command** - Real-time autonomous fleet monitoring
- **E-Krishak** - AI-powered crop pest detection
- **Gate Management** - ANPR-based entry/exit automation
- **Restaurant App** - Android food ordering application

### Experience

- Junior Research Assistant Fellow @ TiHAN, IIT Hyderabad
- Associate Engineer @ Indus Towers
- Research Intern @ TiHAN (Suzuki Solio Project)
- ML Intern @ Jindal Steel and Power
- IEEE Chairperson @ OPJU
- Head Convenor @ Technorollix

## Performance

- Lighthouse Score: 90+
- First Load JS: <150 KB
- Static page generation
- Optimized images with Next.js Image

## License

© 2026 Manish Gupta. All rights reserved.

## Contact

- **Email:** manishgupta9479@gmail.com
- **LinkedIn:** [Manish Gupta](https://www.linkedin.com/in/manish-gupta-in/)
- **GitHub:** [@manish-gupta-in](https://github.com/manish-gupta-in)
- **Twitter:** [@manish_gupta_in](https://x.com/manish_gupta_in)

---

Built with ❤️ using Next.js 14 and Tailwind CSS
