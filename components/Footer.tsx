import React from "react";
import Link from "next/link";
import { Sparkles, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#12141D] text-white pt-16 pb-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-xl bg-coral-500 flex items-center justify-center text-white">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="text-xl font-bold tracking-tight font-sans text-white">
                InterVue<span className="text-coral-500 font-extrabold">.ai</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Ultra-fast AI mock interview assistant powered by Groq LLM intelligence. Elevate your technical communication and secure top engineering offers.
            </p>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gray-800 text-xs text-coral-400 border border-gray-700 font-medium">
              ⚡ Powered by Groq (llama-3.1-8b-instant)
            </span>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-gray-300 mb-4">Roles Supported</h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li><Link href="/interview?role=AI%2FML%20Engineer" className="hover:text-coral-400 transition-colors">AI / ML Engineer</Link></li>
              <li><Link href="/interview?role=Full-Stack%20Developer" className="hover:text-coral-400 transition-colors">Full-Stack Developer</Link></li>
              <li><Link href="/interview?role=Data%20Scientist" className="hover:text-coral-400 transition-colors">Data Scientist</Link></li>
              <li><Link href="/interview?role=System%20Architect" className="hover:text-coral-400 transition-colors">System Architect</Link></li>
              <li><Link href="/interview?role=Product%20Manager" className="hover:text-coral-400 transition-colors">Product Manager</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-gray-300 mb-4">Features</h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li><Link href="/interview" className="hover:text-coral-400 transition-colors">Adaptive Interview Engine</Link></li>
              <li><Link href="/dashboard" className="hover:text-coral-400 transition-colors">Real-time Clarity & Tech Scoring</Link></li>
              <li><Link href="/dashboard" className="hover:text-coral-400 transition-colors">Ideal Answer Breakdown</Link></li>
              <li><Link href="/interview" className="hover:text-coral-400 transition-colors">Voice Speech-to-Text & TTS</Link></li>
              <li><Link href="/dashboard" className="hover:text-coral-400 transition-colors">Performance History Tracking</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-gray-300 mb-4">Get Started</h4>
            <p className="text-sm text-gray-400 mb-4">Ready to test your skills in a realistic AI interview environment?</p>
            <Link
              href="/interview"
              className="inline-block w-full text-center bg-coral-500 hover:bg-coral-600 text-white font-semibold text-sm py-2.5 px-4 rounded-xl shadow-lg shadow-coral-500/20 transition-colors"
            >
              Start Free Practice Session
            </Link>
          </div>

        </div>

        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>© {new Date().getFullYear()} InterVue AI Mock Interview Platform. All rights reserved.</p>
          <div className="flex items-center gap-1">
            <span>Built with precision for tech professionals</span>
            <Heart className="w-3.5 h-3.5 text-coral-500 fill-coral-500" />
          </div>
        </div>
      </div>
    </footer>
  );
}
