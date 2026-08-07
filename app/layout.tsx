import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "InterVue AI - Generative AI Mock Interview Platform",
  description: "Get real-time AI interview evaluations, dynamic adaptive questions, clarity & technical depth feedback, and hire readiness scores powered by Groq LLM speed.",
  keywords: ["InterVue AI", "AI Mock Interview", "Groq", "LLM Interviewer", "Tech Interview Prep", "Next.js", "Firebase"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="pastel-bg min-h-screen flex flex-col antialiased text-gray-900 selection:bg-coral-100 selection:text-coral-600">
        <Navbar />
        <main className="flex-grow pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
