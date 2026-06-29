import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CartProvider } from "../lib/CartContext";
import Navbar from "../components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Premium Cloud BD | AI Tools & Software Subscriptions Bangladesh",
  description: "Get genuine premium AI subscriptions and software accounts in Bangladesh. Buy Claude Pro, ChatGPT Plus, Gemini Pro, Canva Pro, Cursor Pro, Perplexity Pro via bKash, Nagad, and Rocket with instant delivery.",
  keywords: "Claude Pro Bangladesh, ChatGPT Plus bKash, Canva Pro Nagad, Cursor Pro Rocket, AI subscriptions Bangladesh, Premium Cloud BD, Perplexity Pro BD",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
      style={{ colorScheme: "dark" }}
    >
      <body className="min-h-full flex flex-col bg-zinc-950 text-white selection:bg-indigo-500 selection:text-white">
        <CartProvider>
          <Navbar />
          <main className="flex-1 flex flex-col">{children}</main>
        </CartProvider>
      </body>
    </html>
  );
}

