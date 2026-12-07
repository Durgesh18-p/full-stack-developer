import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://full-stack-developer-durgesh.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Durgesh Suryawanshi — Full-Stack Developer | React.js, Next.js & Node.js Software Engineer",
    template: "%s | Durgesh Suryawanshi",
  },
  description:
    "Durgesh Suryawanshi is a Full-Stack Developer and Software Engineer with 3+ years of experience in Frontend (React.js, Next.js, TypeScript) and Backend (Node.js, PostgreSQL, MongoDB, Redis, AWS) development.",
  keywords: [
    "Full-Stack Developer",
    "Fullstack Developer",
    "Frontend Developer",
    "Backend Developer",
    "Software Engineer",
    "Software Developer",
    "React.js Developer",
    "React JS Developer",
    "Next.js Developer",
    "Node.js Developer",
    "TypeScript Developer",
    "MERN Stack Developer",
    "SaaS Developer",
    "AWS Developer",
    "MongoDB Query Optimization",
    "Durgesh Suryawanshi",
    "Software Developer Pune",
  ],
  authors: [{ name: "Durgesh Suryawanshi", url: siteUrl }],
  creator: "Durgesh Suryawanshi",
  publisher: "Durgesh Suryawanshi",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Durgesh Suryawanshi — Full-Stack Developer",
    title:
      "Durgesh Suryawanshi — Full-Stack Developer | React.js & Node.js Software Engineer",
    description:
      "Software Engineer & Full-Stack Developer specializing in React.js, Next.js, Node.js, TypeScript, PostgreSQL, MongoDB, Redis, AWS deployments, and technical SEO.",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Durgesh Suryawanshi — Full-Stack Developer | React.js & Node.js Software Engineer",
    description:
      "Full-Stack, Frontend & Backend Software Engineer building scalable SaaS apps with React.js, Next.js, Node.js, TypeScript, and AWS.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "google15f2c14edc073363",
  },
};

export const viewport: Viewport = {
  themeColor: "#0e7490",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Durgesh Suryawanshi",
      url: siteUrl,
      email: "mailto:suryadurgesh18@gmail.com",
      telephone: "+91-9405807468",
      jobTitle: [
        "Full-Stack Developer",
        "Software Engineer",
        "Software Developer",
        "Frontend Developer",
        "Backend Developer",
        "React.js Developer",
      ],
      description:
        "Full-Stack Developer and Software Engineer with 3+ years of experience building scalable SaaS applications using React.js, Next.js, Node.js, TypeScript, PostgreSQL, MongoDB, Redis, and AWS.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Pune",
        addressRegion: "Maharashtra",
        addressCountry: "IN",
      },
      worksFor: {
        "@type": "Organization",
        name: "Proplus Data",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "MGM's College of CS and IT, Nanded",
      },
      knowsAbout: [
        "Full-Stack Development",
        "Frontend Development",
        "Backend Development",
        "Software Engineering",
        "React.js",
        "Next.js",
        "TypeScript",
        "JavaScript",
        "Node.js",
        "Express.js",
        "PostgreSQL",
        "MongoDB",
        "Redis",
        "GraphQL",
        "Prisma ORM",
        "Tailwind CSS",
        "AWS EC2",
        "Query Optimization",
        "Multi-Tenant Architecture",
        "Role-Based Access Control (RBAC)",
        "Technical SEO",
        "Stripe Payment Integration",
        "ICICI Payment Gateway",
      ],
      sameAs: [
        "https://linkedin.com/in/durgesh-suryawanshi",
        "https://github.com/durgeshsuryawanshi",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Durgesh Suryawanshi — Full-Stack Developer Portfolio",
      description:
        "Portfolio of Durgesh Suryawanshi, Full-Stack Developer, React.js Developer, Frontend & Backend Software Engineer.",
      publisher: {
        "@id": `${siteUrl}/#person`,
      },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#0b1221] font-sans selection:bg-[#0e7490]/20 selection:text-[#0b1221]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
