"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Sparkles, ArrowRight, Video, Mic, CheckCircle2, ShieldCheck, 
  Brain, BarChart3, Zap, Play, MessageSquare, Code, Cpu, Award, 
  ChevronRight, Star, UserCheck
} from "lucide-react";

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<"summary" | "transcript" | "followups">("summary");
  const [selectedRole, setSelectedRole] = useState("AI/ML Engineer");

  const roles = [
    { title: "AI/ML Engineer", icon: Brain, desc: "LLMs, Neural Nets, PyTorch & Vector Databases" },
    { title: "Full-Stack Developer", icon: Code, desc: "Next.js, React, Node.js & Database Architecture" },
    { title: "Data Scientist", icon: BarChart3, desc: "Statistical modeling, Python, SQL & ML pipelines" },
    { title: "System Architect", icon: Cpu, desc: "Microservices, Distributed Caching & High Availability" },
    { title: "Product Manager", icon: UserCheck, desc: "Product roadmap, metric analysis & user research" },
  ];

  return (
    <div className="relative overflow-hidden min-h-screen">
      
      {/* Background Pastel Glow Accents */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-tr from-coral-200/40 via-amber-100/50 to-emerald-100/40 blur-3xl -z-10 rounded-full pointer-events-none" />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-20 relative">
        
        {/* Floating User Note Cards safely positioned outside central text bounds */}
        <div className="hidden xl:block absolute top-4 -right-2 2xl:right-6 w-64 p-4 rounded-2xl bg-[#FFF8E7] border border-amber-200/60 shadow-lg rotate-2 z-0 transition-transform hover:rotate-0 pointer-events-none xl:pointer-events-auto">
          <p className="text-xs text-amber-900 leading-relaxed font-sans font-medium">
            "InterVue AI helped me practice System Design & concurrency trade-offs. The instant Groq feedback gave me the confidence to ace my Senior Engineer interview!"
          </p>
          <div className="flex items-center gap-2 mt-3 pt-2 border-t border-amber-200/40">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" alt="User" className="w-6 h-6 rounded-full" />
            <div>
              <p className="text-xs font-bold text-amber-950">Sarah Chen</p>
              <p className="text-[10px] text-amber-700">Senior Full-Stack Engineer</p>
            </div>
          </div>
        </div>

        <div className="hidden xl:block absolute top-36 -left-2 2xl:left-6 w-64 p-4 rounded-2xl bg-[#EDF5FF] border border-blue-200/60 shadow-lg -rotate-3 z-0 transition-transform hover:rotate-0 pointer-events-none xl:pointer-events-auto">
          <p className="text-xs text-blue-950 leading-relaxed font-sans font-medium">
            "The adaptive question engine is insane. When I answered well on PyTorch, InterVue AI pushed me into LLM RAG edge cases just like my real technical screen!"
          </p>
          <div className="flex items-center gap-2 mt-3 pt-2 border-t border-blue-200/40">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" alt="User" className="w-6 h-6 rounded-full" />
            <div>
              <p className="text-xs font-bold text-blue-950">Alex Rivera</p>
              <p className="text-[10px] text-blue-700">Lead AI / ML Researcher</p>
            </div>
          </div>
        </div>

        {/* Hero Headline & CTA */}
        <div className="text-center max-w-2xl lg:max-w-3xl mx-auto mb-12 relative z-10">
          
          {/* Trust Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-gray-200/80 shadow-sm text-xs font-semibold text-gray-700 mb-6">
            <span className="w-4 h-4 rounded-full bg-coral-500 text-white flex items-center justify-center text-[10px]">
              <Sparkles className="w-2.5 h-2.5" />
            </span>
            <span>Powered by Groq AI</span>
            <span className="text-gray-300">•</span>
            <span className="text-gray-500">Trusted by 400,000+ Professionals</span>
          </div>

          {/* Main Title matching Dribbble typography */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-serif text-gray-900 tracking-tight leading-[1.15] mb-6">
            AI Interview Assistant: Get Real-Time <br className="hidden sm:inline" />
            <span className="coral-text-gradient italic font-serif">Help For Every Interview</span>
          </h1>

          <p className="text-base sm:text-lg text-gray-600 font-sans leading-relaxed max-w-2xl mx-auto mb-8">
            Provide answers to interview questions, receive instant clarity & technical depth scoring, and practice with stealthy AI assistance tailored to your exact tech stack.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/interview"
              className="w-full sm:w-auto bg-coral-500 hover:bg-coral-600 text-white font-semibold text-base px-8 py-3.5 rounded-full shadow-xl shadow-coral-500/30 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2 group"
            >
              <Sparkles className="w-5 h-5" />
              <span>Get Started for Free</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/dashboard"
              className="w-full sm:w-auto bg-white hover:bg-gray-50 text-gray-800 border border-gray-200/80 font-semibold text-base px-7 py-3.5 rounded-full shadow-sm transition-colors flex items-center justify-center gap-2"
            >
              <BarChart3 className="w-4 h-4 text-coral-500" />
              <span>View Dashboard</span>
            </Link>
          </div>
        </div>

        {/* Live Viewport Showcase (Direct Replica of Dribbble Shot) */}
        <div className="max-w-5xl mx-auto relative mt-8 z-10">
          
          <div className="rounded-[32px] p-4 sm:p-6 bg-gradient-to-b from-white/90 to-white/70 backdrop-blur-xl border border-white/80 shadow-2xl shadow-gray-900/10">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              
              {/* Left Column: Candidate WebCam / Video Viewport */}
              <div className="lg:col-span-6 relative rounded-2xl overflow-hidden bg-gray-900 aspect-[4/3] sm:aspect-[16/11] shadow-md group border border-gray-800">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=80"
                  alt="Candidate Live Stream"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-95"
                />

                {/* Top Video Overlay Badge */}
                <div className="absolute top-4 left-4 flex items-center gap-2 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-white text-xs font-medium border border-white/10">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span>Live Mock Session</span>
                </div>

                {/* Bottom Control Bar on Video Viewport */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-3 bg-black/70 backdrop-blur-md px-4 py-2 rounded-full text-white border border-white/10 shadow-lg">
                  <button className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors">
                    <Mic className="w-4 h-4 text-white" />
                  </button>
                  <button className="w-8 h-8 rounded-full bg-coral-500 flex items-center justify-center text-white shadow-sm">
                    <Video className="w-4 h-4" />
                  </button>
                  <button className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors">
                    <Sparkles className="w-4 h-4 text-amber-300" />
                  </button>
                </div>
              </div>

              {/* Right Column: AI Assistant Live Feed */}
              <div className="lg:col-span-6 flex flex-col justify-between bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                
                {/* Header Window Bar */}
                <div className="flex items-center justify-between border-b border-gray-100 pb-3 mb-4">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded-full bg-red-400" />
                      <span className="w-3 h-3 rounded-full bg-amber-400" />
                      <span className="w-3 h-3 rounded-full bg-emerald-400" />
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-gray-800">
                    <div className="w-5 h-5 rounded-md bg-coral-500 text-white flex items-center justify-center text-[10px]">
                      <Sparkles className="w-3 h-3" />
                    </div>
                    <span>InterVue AI</span>
                  </div>
                </div>

                {/* Dynamic Content Feed */}
                <div className="space-y-4 flex-1">
                  
                  {/* AI Question Prompt Box */}
                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-full bg-coral-100 text-coral-600 font-bold text-xs flex items-center justify-center shrink-0">
                      Q1
                    </div>
                    <div className="bg-gray-50 border border-gray-100 rounded-2xl p-3.5 text-xs sm:text-sm text-gray-800 leading-relaxed font-medium">
                      "Privacy and relevance are big concerns in AI deployment. How does your vector search layer address data isolation?"
                    </div>
                  </div>

                  {/* Highlighted AI Response / Evaluation Card matching screenshot */}
                  <div className="p-4 rounded-2xl bg-coral-50/80 border border-coral-200/80 text-xs sm:text-sm text-coral-950 leading-relaxed font-sans relative">
                    <div className="flex items-center gap-1.5 text-coral-600 font-bold text-xs mb-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Groq AI Feedback: 9.2/10 Technical Depth</span>
                    </div>
                    "InterVue AI evaluated your technical answer on Vector Database isolation: Excellent clarity (9/10). To reach a top score, elaborate on tenant-isolated namespaces vs payload-level field security in Qdrant/Milvus to ensure zero cross-tenant leakage..."
                  </div>
                </div>

                {/* Bottom Tabs & Input Field */}
                <div className="mt-4 pt-3 border-t border-gray-100">
                  
                  {/* Tab bar */}
                  <div className="flex items-center gap-2 mb-3 text-xs font-medium text-gray-500 overflow-x-auto pb-1">
                    <button
                      onClick={() => setActiveTab("summary")}
                      className={`px-3 py-1.5 rounded-full transition-colors ${
                        activeTab === "summary" ? "bg-gray-900 text-white font-semibold" : "bg-gray-100 hover:bg-gray-200 text-gray-700"
                      }`}
                    >
                      Meeting Summary
                    </button>
                    <button
                      onClick={() => setActiveTab("transcript")}
                      className={`px-3 py-1.5 rounded-full transition-colors ${
                        activeTab === "transcript" ? "bg-gray-900 text-white font-semibold" : "bg-gray-100 hover:bg-gray-200 text-gray-700"
                      }`}
                    >
                      Transcript
                    </button>
                    <button
                      onClick={() => setActiveTab("followups")}
                      className={`px-3 py-1.5 rounded-full transition-colors ${
                        activeTab === "followups" ? "bg-gray-900 text-white font-semibold" : "bg-gray-100 hover:bg-gray-200 text-gray-700"
                      }`}
                    >
                      Follow-ups
                    </button>
                  </div>

                  {/* Simulated Question Input Field */}
                  <div className="relative flex items-center">
                    <input
                      type="text"
                      readOnly
                      value="How does InterVue AI evaluate clarity & technical depth?"
                      className="w-full bg-gray-50 border border-gray-200 rounded-full py-2.5 pl-4 pr-12 text-xs text-gray-700 focus:outline-none"
                    />
                    <Link
                      href="/interview"
                      className="absolute right-1.5 w-7 h-7 rounded-full bg-coral-500 hover:bg-coral-600 text-white flex items-center justify-center transition-colors"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* Target Roles & Adaptive Engine Section */}
      <section className="py-16 bg-white/60 border-y border-gray-100 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-bold font-serif text-gray-900 mb-4">
              Tailored For Modern Tech Roles
            </h2>
            <p className="text-sm sm:text-base text-gray-600">
              Select your candidate track. Our Groq-powered engine generates customized adaptive questions and evaluates your responses against real FAANG & top tech hiring rubrics.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {roles.map((r, i) => {
              const IconComp = r.icon;
              const isSelected = selectedRole === r.title;
              return (
                <button
                  key={i}
                  onClick={() => setSelectedRole(r.title)}
                  className={`p-5 rounded-2xl text-left transition-all border ${
                    isSelected
                      ? "bg-white border-coral-500 shadow-xl shadow-coral-500/10 ring-2 ring-coral-500/20"
                      : "bg-white/70 border-gray-200/80 hover:bg-white hover:border-gray-300 shadow-sm"
                  }`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${
                    isSelected ? "bg-coral-500 text-white" : "bg-coral-50 text-coral-600"
                  }`}>
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-gray-900 mb-1">{r.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{r.desc}</p>
                </button>
              );
            })}
          </div>

          {/* Quick Start Link */}
          <div className="text-center mt-10">
            <Link
              href={`/interview?role=${encodeURIComponent(selectedRole)}`}
              className="inline-flex items-center gap-2 text-sm font-bold text-coral-600 hover:text-coral-700 bg-coral-50 px-5 py-2.5 rounded-full border border-coral-200/60 transition-all hover:scale-105"
            >
              <span>Practice {selectedRole} Interview Now</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </section>

      {/* Features Showcase Section */}
      <section id="features" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-extrabold uppercase tracking-widest text-coral-600 bg-coral-50 px-3 py-1 rounded-full border border-coral-200/50">
            Intelligent Engine
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-serif text-gray-900 mt-4 mb-4">
            Everything You Need To Ace Your Next Offer
          </h2>
          <p className="text-base text-gray-600">
            Built for speed and precision using Groq's high-throughput `llama-3.1-8b-instant` LLM inference.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="glass-card rounded-3xl p-7 border border-white shadow-xl hover:shadow-2xl transition-all">
            <div className="w-12 h-12 rounded-2xl bg-coral-100 text-coral-600 flex items-center justify-center mb-6">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Adaptive Difficulty</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              If your answer demonstrates deep mastery, the AI dynamically escalates to complex architecture edge cases. If you stumble, it provides helpful clarifying follow-ups.
            </p>
          </div>

          <div className="glass-card rounded-3xl p-7 border border-white shadow-xl hover:shadow-2xl transition-all">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-6">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">3-Factor Evaluation</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Get detailed real-time ratings across **Clarity**, **Technical Depth**, and **Communication**, plus key strengths and exact improvement suggestions.
            </p>
          </div>

          <div className="glass-card rounded-3xl p-7 border border-white shadow-xl hover:shadow-2xl transition-all">
            <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center mb-6">
              <Video className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Voice & Video Sandbox</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Practice speaking naturally using speech-to-text dictation and WebCam feedback to mirror the intensity of live video technical screen rounds.
            </p>
          </div>

        </div>

      </section>

      {/* Bottom Dark Callout Banner matching Dribbble layout */}
      <section className="py-20 bg-[#12141D] text-white text-center relative overflow-hidden">
        <div className="max-w-3xl mx-auto px-4 relative z-10">
          <h2 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight mb-6">
            Ready to turn your next interview into an offer?
          </h2>
          <p className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto mb-8">
            Join thousands of software engineers, AI researchers, and data scientists using InterVue AI to prepare with confidence.
          </p>
          <Link
            href="/interview"
            className="inline-flex items-center gap-2 bg-coral-500 hover:bg-coral-600 text-white font-semibold px-8 py-3.5 rounded-full shadow-xl shadow-coral-500/30 transition-all hover:scale-105"
          >
            <span>Get Started for Free</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

    </div>
  );
}
