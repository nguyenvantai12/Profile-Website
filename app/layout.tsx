import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nguyễn Văn Tài | Software Engineering Student",
  description: "Personal profile of Nguyễn Văn Tài, Software Engineering student at VKU, interested in Artificial Intelligence, Machine Learning and modern software development.",
  openGraph: {
    title: "Nguyễn Văn Tài | Software Engineering Student",
    description: "Personal profile of Nguyễn Văn Tài, Software Engineering student at VKU, interested in Artificial Intelligence, Machine Learning and modern software development.",
    type: "website",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased scroll-smooth`}>
      <body className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-white">
        {children}
      </body>
    </html>
  );
}
