# Durgesh Suryawanshi - Portfolio

A modern, responsive portfolio website built with Next.js 16, TypeScript, and Tailwind CSS.

## Features

- **Modern Design**: Clean, professional layout with smooth animations
- **Responsive**: Fully responsive design that works on all devices
- **Dark Mode Support**: Automatic dark mode based on system preferences
- **Smooth Scrolling**: Navigation with smooth scroll behavior
- **SEO Optimized**: Proper meta tags and semantic HTML
- **Fast Performance**: Built with Next.js for optimal performance

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Fonts**: Geist Sans & Geist Mono (via next/font)

## Getting Started

First, install dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
src/
├── app/
│   ├── globals.css      # Global styles
│   ├── layout.tsx       # Root layout with metadata
│   └── page.tsx         # Main page with all sections
└── components/
    ├── Contact.tsx      # Contact section
    ├── Education.tsx    # Education section
    ├── Experience.tsx   # Professional experience
    ├── Hero.tsx         # Hero section
    ├── Navigation.tsx   # Navigation bar
    ├── Projects.tsx     # Projects section
    └── Skills.tsx       # Technical skills
```

## Build for Production

```bash
npm run build
npm start
```

## Deploy on Vercel

This project is ready for deployment on Vercel. Follow these steps:

1. **Push to GitHub**: Push your code to a GitHub repository
2. **Connect to Vercel**: Go to [vercel.com](https://vercel.com) and sign in
3. **Import Project**: Click "Add New Project" and import your GitHub repository
4. **Deploy**: Vercel will automatically detect the Next.js configuration and deploy

The deployment is automatic - no additional configuration needed!

### Environment Variables (Optional)

If you need to add environment variables in the future:
1. Go to your Vercel project settings
2. Navigate to "Environment Variables"
3. Add your variables
4. Redeploy your project

## Customization

To customize the portfolio content:

1. **Personal Information**: Edit the `Hero.tsx` and `Contact.tsx` components
2. **Experience**: Update the `experiences` array in `Experience.tsx`
3. **Projects**: Modify the `projects` array in `Projects.tsx`
4. **Skills**: Update the `skillCategories` array in `Skills.tsx`
5. **Education**: Edit the `education` array in `Education.tsx`

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial
- [Tailwind CSS Documentation](https://tailwindcss.com/docs) - learn about Tailwind CSS
