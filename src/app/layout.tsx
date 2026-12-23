import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vairavasamy R. | AI & Web Developer",
  description: "Portfolio of Vairavasamy R., an AI and web developer building useful digital experiences.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
