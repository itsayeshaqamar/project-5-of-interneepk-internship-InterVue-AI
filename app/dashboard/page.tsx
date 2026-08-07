"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  BarChart2, Play, Video, Trophy, Sparkles, Award, Clock, CheckCircle2, 
  ChevronRight, ArrowUpRight, Plus, Filter, BookOpen, Layers, Target, RefreshCw
} from "lucide-react";
import { getUserInterviewSessions, InterviewSession, auth } from "@/lib/firebase";

export default function DashboardPage() {
  const [sessions, setSessions] = useState<InterviewSession[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSession, setSelectedSession] = useState<InterviewSession | null>(null);

  // New Interview Modal Config
  const [showConfigModal, setShowConfigModal] = useState(false);
  const [selectedRole, setSelectedRole] = useState("Full-Stack Developer");
  const [selectedSeniority, setSelectedSeniority] = useState("Senior");
  const [selectedTopic, setSelectedTopic] = useState("System Design & Architecture");

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      const userId = auth.currentUser?.uid || "guest_demo_user";
      const userSessions = await getUserInterviewSessions(userId);

      // If no sessions exist yet, populate with sample demonstration sessions
      if (!userSessions || userSessions.length === 0) {
        const demoSessions: InterviewSession[] = [
          {
            id: "demo_1",
            userId: userId,
            role: "AI / ML Engineer",
            seniority: "Senior",
            topic: "LLMs & Vector Databases",
            date: "2026-08-06",
            totalScore: 8.8,
            clarityScore: 9.0,
            techScore: 8.5,
            commScore: 9.0,
            questionsCount: 4,
            transcript: [
              {
                question: "How do you mitigate context window overflow when building RAG pipelines for large PDFs?",
                answer: "I utilize chunking strategies with overlap (e.g. 500 tokens with 50 token overlap), embedding with OpenAI or BGE models, and metadata filtering in Milvus/Qdrant. For long documents, Map-Reduce or Parent-Child retriever architectures are used.",
                evaluation: {
                  clarity: 9,
                  techDepth: 9,
                  communication: 9,
                  strengths: ["Clear retrieval architecture explained", "Specific chunking overlap parameters mentioned"],
                  improvements: ["Mention hybrid search (BM25 + Dense)"],
                  idealAnswer: "A full answer covers hybrid sparse/dense retrieval, re-ranking with Cohere/BGE, and parent document retrival."
                }
              }
            ]
          },
          {
            id: "demo_2",
            userId: userId,
            role: "Full-Stack Developer",
            seniority: "Mid-Level",
            topic: "Next.js & Microservices",
            date: "2026-08-04",
            totalScore: 8.2,
            clarityScore: 8.5,
            techScore: 8.0,
            commScore: 8.2,
            questionsCount: 3,
            transcript: [
              {
                question: "Explain the difference between Server Components and Client Components in Next.js App Router.",
                answer: "Server Components run exclusively on the server at build or request time, keeping large JS bundles out of the client. Client components use 'use client' and handle interactive hooks like useState and useEffect.",
                evaluation: {
                  clarity: 9,
                  techDepth: 8,
                  communication: 8,
                  strengths: ["Accurate bundle size explanation", "Correct directive usage"],
                  improvements: ["Explain server context boundary passing rules"],
                  idealAnswer: "Server components reduce bundle hydration overhead and secure secrets; client components manage DOM events."
                }
              }
            ]
          }
        ];
        setSessions(demoSessions);
      } else {
        setSessions(userSessions);
      }
      setLoading(false);
    }

    loadData();
  }, []);

  // Compute Aggregate Metrics
  const totalInterviews = sessions.length;
  const avgTechScore = sessions.length > 0 
    ? (sessions.reduce((acc, s) => acc + (s.techScore || s.totalScore), 0) / sessions.length).toFixed(1)
    : "8.5";
  const avgCommScore = sessions.length > 0
    ? (sessions.reduce((acc, s) => acc + (s.commScore || s.totalScore), 0) / sessions.length).toFixed(1)
    : "8.8";
  const readinessIndex = Math.min(98, Math.round((parseFloat(avgTechScore) / 10) * 100));

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-coral-50 text-coral-600 text-xs font-bold mb-3 border border-coral-200/60">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Candidate Portal</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold font-serif text-gray-900">
            Interview Analytics & Practice History
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            Track your real-time Groq evaluation trends, clarity scores, and practice technical rounds.
          </p>
        </div>

        <button
          onClick={() => setShowConfigModal(true)}
          className="bg-coral-500 hover:bg-coral-600 text-white font-semibold text-sm px-6 py-3 rounded-full shadow-lg shadow-coral-500/25 transition-all flex items-center justify-center gap-2 hover:scale-105"
        >
          <Plus className="w-4 h-4" />
          <span>Start New Mock Interview</span>
        </button>
      </div>

      {/* Analytics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
        
        <div className="glass-card rounded-2xl p-5 border border-white shadow-lg">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Total Practice Rounds</span>
            <div className="w-8 h-8 rounded-xl bg-coral-50 text-coral-600 flex items-center justify-center">
              <Trophy className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-gray-900">{totalInterviews}</p>
          <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
            <span className="text-emerald-600 font-bold">+2 this week</span>
          </p>
        </div>

        <div className="glass-card rounded-2xl p-5 border border-white shadow-lg">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Avg Tech Depth</span>
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Target className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-gray-900">{avgTechScore} <span className="text-sm font-normal text-gray-400">/ 10</span></p>
          <p className="text-xs text-emerald-600 font-medium mt-1">High Technical Proficiency</p>
        </div>

        <div className="glass-card rounded-2xl p-5 border border-white shadow-lg">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Communication Score</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Award className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-gray-900">{avgCommScore} <span className="text-sm font-normal text-gray-400">/ 10</span></p>
          <p className="text-xs text-emerald-600 font-medium mt-1">Clear & Structured Answers</p>
        </div>

        <div className="glass-card rounded-2xl p-5 border border-white shadow-lg">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Offer Readiness Index</span>
            <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-coral-600">{readinessIndex}%</p>
          <p className="text-xs text-gray-500 mt-1">Ready for FAANG & top tech rounds</p>
        </div>

      </div>

      {/* Main Grid: Sessions List + Performance Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Recent Interview Sessions */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold font-serif text-gray-900 flex items-center gap-2">
              <Clock className="w-5 h-5 text-coral-500" />
              <span>Recent Interview Sessions</span>
            </h2>
            <span className="text-xs font-semibold text-gray-500">Showing {sessions.length} sessions</span>
          </div>

          {loading ? (
            <div className="glass-card rounded-2xl p-8 text-center text-gray-500">
              <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-2 text-coral-500" />
              <span>Loading interview transcripts...</span>
            </div>
          ) : sessions.length === 0 ? (
            <div className="glass-card rounded-2xl p-8 text-center">
              <p className="text-sm text-gray-600 mb-4">No completed interviews yet.</p>
              <button
                onClick={() => setShowConfigModal(true)}
                className="bg-coral-500 text-white text-xs font-semibold px-4 py-2 rounded-full"
              >
                Start First Session
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {sessions.map((s) => (
                <div
                  key={s.id}
                  className="glass-card rounded-2xl p-5 border border-white shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-coral-100 text-coral-700 text-xs font-bold">
                        {s.role}
                      </span>
                      <span className="text-xs text-gray-500">• {s.seniority}</span>
                      <span className="text-xs text-gray-400">• {s.date}</span>
                    </div>
                    <h3 className="text-base font-bold text-gray-900">{s.topic}</h3>
                    <p className="text-xs text-gray-500">
                      {s.questionsCount || s.transcript?.length || 3} questions answered
                    </p>
                  </div>

                  <div className="flex items-center gap-4 border-t sm:border-t-0 pt-3 sm:pt-0 border-gray-100">
                    <div className="text-right">
                      <span className="text-xs text-gray-500 block">Overall Score</span>
                      <span className="text-lg font-extrabold text-coral-600">
                        {s.totalScore || s.techScore || 8.5} / 10
                      </span>
                    </div>
                    <button
                      onClick={() => setSelectedSession(s)}
                      className="bg-gray-100 hover:bg-coral-50 text-gray-700 hover:text-coral-600 px-4 py-2 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5"
                    >
                      <span>Review Report</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Skill Matrix & Quick Practice Card */}
        <div className="lg:col-span-4 space-y-6">
          
          <div className="glass-card rounded-2xl p-6 border border-white shadow-md">
            <h3 className="text-lg font-bold font-serif text-gray-900 mb-4 flex items-center gap-2">
              <Layers className="w-5 h-5 text-coral-500" />
              <span>Skill Matrix Analysis</span>
            </h3>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-bold text-gray-700 mb-1">
                  <span>Technical Depth</span>
                  <span className="text-coral-600">88%</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div className="bg-coral-500 h-2 rounded-full w-[88%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold text-gray-700 mb-1">
                  <span>Clarity & Structure</span>
                  <span className="text-emerald-600">92%</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div className="bg-emerald-500 h-2 rounded-full w-[92%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold text-gray-700 mb-1">
                  <span>System Architecture</span>
                  <span className="text-blue-600">80%</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full w-[80%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold text-gray-700 mb-1">
                  <span>Behavioral & STAR Method</span>
                  <span className="text-purple-600">85%</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div className="bg-purple-500 h-2 rounded-full w-[85%]" />
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-gray-100 text-xs text-gray-500 leading-relaxed">
              <span className="font-bold text-gray-800">Recommendation:</span> Focus next session on explaining system trade-offs (e.g. latency vs consistency).
            </div>
          </div>

          {/* Rapid Session Launcher Card */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-coral-500 to-coral-600 text-white shadow-xl">
            <Sparkles className="w-8 h-8 text-coral-200 mb-3" />
            <h3 className="text-xl font-bold font-serif mb-2">Ready to test yourself?</h3>
            <p className="text-xs text-coral-100 leading-relaxed mb-5">
              Launch a 5-minute adaptive interview simulation powered by Groq's high-speed LLM.
            </p>
            <Link
              href="/interview"
              className="inline-block w-full text-center bg-white text-coral-600 font-extrabold text-sm py-3 rounded-full shadow-md hover:bg-coral-50 transition-all"
            >
              Start Instant Simulation
            </Link>
          </div>

        </div>

      </div>

      {/* Configurator Modal */}
      {showConfigModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-gray-100">
            
            <h2 className="text-2xl font-bold font-serif text-gray-900 mb-2">
              Configure Mock Interview
            </h2>
            <p className="text-xs text-gray-500 mb-6">
              Customize role parameters. The AI engine will dynamically adapt interview question difficulty.
            </p>

            <div className="space-y-4 mb-6">
              
              <div>
                <label className="block text-xs font-bold uppercase text-gray-700 mb-1.5">Target Role</label>
                <select
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-sm text-gray-900 focus:outline-none focus:border-coral-500"
                >
                  <option value="AI/ML Engineer">AI / ML Engineer</option>
                  <option value="Full-Stack Developer">Full-Stack Developer</option>
                  <option value="Data Scientist">Data Scientist</option>
                  <option value="System Architect">System Architect</option>
                  <option value="Product Manager">Product Manager</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-gray-700 mb-1.5">Seniority Level</label>
                <select
                  value={selectedSeniority}
                  onChange={(e) => setSelectedSeniority(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-sm text-gray-900 focus:outline-none focus:border-coral-500"
                >
                  <option value="Junior">Junior (0-2 YOE)</option>
                  <option value="Mid-Level">Mid-Level (2-5 YOE)</option>
                  <option value="Senior">Senior (5+ YOE)</option>
                  <option value="Lead / Principal">Lead / Principal Staff</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-gray-700 mb-1.5">Interview Focus</label>
                <select
                  value={selectedTopic}
                  onChange={(e) => setSelectedTopic(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-sm text-gray-900 focus:outline-none focus:border-coral-500"
                >
                  <option value="System Design & Architecture">System Design & Architecture</option>
                  <option value="Algorithms & Data Structures">Algorithms & Data Structures</option>
                  <option value="Frameworks & State Management">Frameworks & State Management</option>
                  <option value="Behavioral & STAR Scenarios">Behavioral & STAR Scenarios</option>
                </select>
              </div>

            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowConfigModal(false)}
                className="w-1/2 py-3 border border-gray-200 text-gray-700 rounded-full font-semibold text-sm hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <Link
                href={`/interview?role=${encodeURIComponent(selectedRole)}&seniority=${encodeURIComponent(selectedSeniority)}&topic=${encodeURIComponent(selectedTopic)}`}
                className="w-1/2 text-center bg-coral-500 hover:bg-coral-600 text-white font-semibold text-sm py-3 rounded-full shadow-lg shadow-coral-500/25 transition-all"
              >
                Launch Interview
              </Link>
            </div>

          </div>
        </div>
      )}

      {/* Transcript Review Detail Modal */}
      {selectedSession && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-gray-100">
            
            <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-6">
              <div>
                <span className="px-3 py-1 rounded-full bg-coral-100 text-coral-700 text-xs font-bold">
                  {selectedSession.role} ({selectedSession.seniority})
                </span>
                <h2 className="text-xl font-bold font-serif text-gray-900 mt-2">
                  Session Evaluation Report
                </h2>
              </div>
              <button
                onClick={() => setSelectedSession(null)}
                className="p-2 text-gray-400 hover:text-gray-700 text-sm font-bold"
              >
                ✕ Close
              </button>
            </div>

            <div className="space-y-6">
              {selectedSession.transcript?.map((item, idx) => (
                <div key={idx} className="bg-gray-50 rounded-2xl p-5 border border-gray-100 space-y-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-coral-600">Question #{idx + 1}</p>
                  <p className="text-sm font-semibold text-gray-900">"{item.question}"</p>
                  
                  <div className="bg-white p-3 rounded-xl border border-gray-200/60 text-xs text-gray-700">
                    <span className="font-bold text-gray-900 block mb-1">Your Answer:</span>
                    {item.answer}
                  </div>

                  {item.evaluation && (
                    <div className="bg-coral-50/70 p-3.5 rounded-xl border border-coral-200/60 text-xs space-y-2">
                      <div className="flex items-center justify-between font-bold text-coral-900">
                        <span>Evaluation Scores</span>
                        <span>Overall: {item.evaluation.techDepth || 8}/10</span>
                      </div>
                      <p className="text-gray-700"><strong className="text-emerald-700">Strengths:</strong> {item.evaluation.strengths?.join(", ")}</p>
                      <p className="text-gray-700"><strong className="text-amber-700">Improvements:</strong> {item.evaluation.improvements?.join(", ")}</p>
                      <p className="text-gray-700"><strong className="text-coral-800">Ideal Response:</strong> {item.evaluation.idealAnswer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
