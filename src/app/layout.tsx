import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MYQORA | Digital Innovation & Technology",
  description: "MYQORA — Digital innovation, web development, software and AI solutions.",
  keywords: ["MYQORA", "Digital Innovation", "Web Development", "Software Development", "AI Solutions"],
  openGraph: {
    title: "MYQORA | Digital Innovation & Technology",
    description: "MYQORA — Building tomorrow with technology and innovation.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
