import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Durgesh Suryawanshi — Full-Stack Developer",
  description:
    "Full-Stack Developer with 3+ years of experience building scalable SaaS applications using Next.js, React.js, Node.js, and TypeScript.",
};

export const viewport: Viewport = {
  themeColor: "#00b5d8",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#0b1221] font-sans selection:bg-[#00b5d8]/20 selection:text-[#0b1221]">
        {children}
      </body>
    </html>
  );
}
