import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vairavasamy R. | AI Developer & Web Developer",
  description: "Portfolio of Vairavasamy R., an AI and web developer building thoughtful digital experiences with Next.js, React, TypeScript and Supabase.",
  keywords: ["Vairavasamy", "AI Developer", "Web Developer", "Next.js", "React", "Supabase"],
  openGraph: {
    title: "Vairavasamy R. | AI Developer & Web Developer",
    description: "Curious mind. Builder's mindset. Explore my projects and skills.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
