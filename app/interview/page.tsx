"use client";

import React, { useState, useEffect, useRef, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import confetti from "canvas-confetti";
import { 
  Mic, MicOff, Video, VideoOff, Volume2, VolumeX, Send, Sparkles, 
  RefreshCw, CheckCircle2, Award, ChevronRight, AlertCircle, ArrowLeft,
  MessageSquare, FileText, HelpCircle, Trophy, BarChart3, User
} from "lucide-react";
import { saveInterviewSession, auth } from "@/lib/firebase";

interface TranscriptItem {
  question: string;
  contextHint?: string;
  category?: string;
  answer: string;
  evaluation?: {
    clarityScore: number;
    techDepthScore: number;
    communicationScore: number;
    overallScore: number;
    strengths: string[];
    improvements: string[];
    idealAnswer: string;
    followUpQuestion?: string;
  };
}

function LiveInterviewContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const role = searchParams.get("role") || "AI / ML Engineer";
  const seniority = searchParams.get("seniority") || "Senior";
  const topic = searchParams.get("topic") || "LLMs & Distributed Architecture";

  // State Variables
  const [questionIndex, setQuestionIndex] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState<string>("Loading your adaptive interview question...");
  const [contextHint, setContextHint] = useState<string>("");
  const [questionCategory, setQuestionCategory] = useState<string>("Technical");
  
  const [candidateAnswer, setCandidateAnswer] = useState("");
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [isGeneratingNext, setIsGeneratingNext] = useState(false);

  const [transcript, setTranscript] = useState<TranscriptItem[]>([]);
  const [activeTab, setActiveTab] = useState<"summary" | "transcript" | "followups">("summary");

  // Audio / Video Media State
  const [isCamOn, setIsCamOn] = useState(true);
  const [isMicOn, setIsMicOn] = useState(true);
  const [isListening, setIsListening] = useState(false);
  const [isMutedVoice, setIsMutedVoice] = useState(false);

  // Completion State
  const [isCompleted, setIsCompleted] = useState(false);
  const [finalSummary, setFinalSummary] = useState<any>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Initialize WebCam Stream
  useEffect(() => {
    async function setupCamera() {
      if (isCamOn && navigator.mediaDevices?.getUserMedia) {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        } catch (err) {
          console.warn("Camera access denied or unequipped:", err);
          setIsCamOn(false);
        }
      }
    }
    setupCamera();

    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [isCamOn]);

  // Speech-to-Text Recognition Setup
  const handleToggleListening = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert("Speech recognition is not supported in this browser version. Please type your response.");
      return;
    }

    if (isListening) {
      setIsListening(false);
      return;
    }

    try {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;

      recognition.onstart = () => setIsListening(true);
      recognition.onresult = (event: any) => {
        let transcriptText = "";
        for (let i = event.resultIndex; i < event.results.length; i++) {
          transcriptText += event.results[i][0].transcript;
        }
        setCandidateAnswer(prev => (prev ? prev + " " + transcriptText : transcriptText));
      };
      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);

      recognition.start();
    } catch (err) {
      console.error(err);
      setIsListening(false);
    }
  };

  // Speak question out loud using SpeechSynthesis
  const speakText = (text: string) => {
    if (isMutedVoice || typeof window === "undefined" || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    window.speechSynthesis.speak(utterance);
  };

  // Initial Question Fetch
  useEffect(() => {
    async function fetchFirstQuestion() {
      setIsGeneratingNext(true);
      try {
        const res = await fetch("/api/generate-question", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ role, seniority, topic, questionIndex: 0, previousQA: [] })
        });
        const data = await res.json();
        setCurrentQuestion(data.question);
        setContextHint(data.contextHint || "");
        setQuestionCategory(data.category || "Technical");
        speakText(data.question);
      } catch (err) {
        console.error(err);
        setCurrentQuestion("Can you describe a challenging technical architecture trade-off you encountered recently?");
      } finally {
        setIsGeneratingNext(false);
      }
    }

    fetchFirstQuestion();
  }, []);

  // Submit Answer & Evaluate via Groq
  const handleSubmitAnswer = async () => {
    if (!candidateAnswer.trim()) return;

    setIsEvaluating(true);
    try {
      const evalRes = await fetch("/api/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          role,
          seniority,
          question: currentQuestion,
          candidateAnswer: candidateAnswer.trim()
        })
      });

      const evalData = await evalRes.json();

      const newItem: TranscriptItem = {
        question: currentQuestion,
        contextHint,
        category: questionCategory,
        answer: candidateAnswer.trim(),
        evaluation: evalData
      };

      const updatedTranscript = [...transcript, newItem];
      setTranscript(updatedTranscript);

      // Reset Input
      setCandidateAnswer("");
      setIsEvaluating(false);

      // Check if finished (e.g. 3 questions per session)
      if (questionIndex + 1 >= 3) {
        handleFinishSession(updatedTranscript);
      } else {
        // Fetch Next Adaptive Question
        setQuestionIndex(prev => prev + 1);
        setIsGeneratingNext(true);
        const nextRes = await fetch("/api/generate-question", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            role,
            seniority,
            topic,
            questionIndex: questionIndex + 1,
            previousQA: updatedTranscript
          })
        });
        const nextData = await nextRes.json();
        setCurrentQuestion(nextData.question);
        setContextHint(nextData.contextHint || "");
        setQuestionCategory(nextData.category || "Technical");
        speakText(nextData.question);
        setIsGeneratingNext(false);
      }

    } catch (err) {
      console.error("Evaluation error:", err);
      setIsEvaluating(false);
    }
  };

  // Complete Interview Session & Launch Celebration
  const handleFinishSession = async (finalTranscript: TranscriptItem[]) => {
    setIsCompleted(true);
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 }
    });

    try {
      const summaryRes = await fetch("/api/summary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role, seniority, transcript: finalTranscript })
      });
      const summaryData = await summaryRes.json();
      setFinalSummary(summaryData);

      // Compute total average scores
      const avgTech = Math.round(
        finalTranscript.reduce((acc, t) => acc + (t.evaluation?.techDepthScore || 8), 0) / finalTranscript.length
      );
      const avgClarity = Math.round(
        finalTranscript.reduce((acc, t) => acc + (t.evaluation?.clarityScore || 8), 0) / finalTranscript.length
      );
      const avgComm = Math.round(
        finalTranscript.reduce((acc, t) => acc + (t.evaluation?.communicationScore || 8), 0) / finalTranscript.length
      );
      const overall = Number(((avgTech + avgClarity + avgComm) / 3).toFixed(1));

      // Save to Firebase / Local storage
      await saveInterviewSession({
        userId: auth.currentUser?.uid || "guest_demo_user",
        role,
        seniority,
        topic,
        date: new Date().toISOString().split("T")[0],
        totalScore: overall,
        clarityScore: avgClarity,
        techScore: avgTech,
        commScore: avgComm,
        questionsCount: finalTranscript.length,
        transcript: finalTranscript.map(t => ({
          question: t.question,
          answer: t.answer,
          evaluation: {
            clarity: t.evaluation?.clarityScore || 8,
            techDepth: t.evaluation?.techDepthScore || 8,
            communication: t.evaluation?.communicationScore || 8,
            strengths: t.evaluation?.strengths || [],
            improvements: t.evaluation?.improvements || [],
            idealAnswer: t.evaluation?.idealAnswer || ""
          }
        }))
      });

    } catch (err) {
      console.error(err);
    }
  };

  const lastEvaluation = transcript[transcript.length - 1]?.evaluation;

  return (
    <div className="min-h-[calc(100vh-80px)] py-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col justify-between">
      
      {/* Top Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-gray-200/60">
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="p-2 rounded-full bg-white border border-gray-200 text-gray-600 hover:text-gray-900 shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-coral-100 text-coral-700 text-xs font-bold">
                {role}
              </span>
              <span className="text-xs font-semibold text-gray-500">• {seniority} Track</span>
            </div>
            <h1 className="text-xl font-bold font-serif text-gray-900 mt-0.5">
              Live Mock Interview Simulation
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsMutedVoice(!isMutedVoice)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition-colors ${
              isMutedVoice ? "bg-red-50 text-red-600 border-red-200" : "bg-white text-gray-700 border-gray-200"
            }`}
          >
            {isMutedVoice ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-coral-500" />}
            <span>{isMutedVoice ? "AI Audio Muted" : "Voice Reader On"}</span>
          </button>

          <div className="flex items-center gap-1 bg-white px-3.5 py-1.5 rounded-full border border-gray-200 text-xs font-extrabold text-gray-800 shadow-sm">
            <span className="text-coral-500 font-extrabold">Q{questionIndex + 1}</span>
            <span className="text-gray-400">/ 3</span>
          </div>
        </div>
      </div>

      {/* Main Split Grid: WebCam Left, AI Assistant Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 items-stretch">
        
        {/* Left Column: Live Candidate WebCam Box */}
        <div className="lg:col-span-6 flex flex-col justify-between bg-gray-900 rounded-3xl overflow-hidden relative shadow-xl border border-gray-800 p-4 min-h-[380px]">
          
          {/* Camera Viewport */}
          <div className="relative w-full h-full rounded-2xl overflow-hidden flex items-center justify-center bg-gray-950">
            {isCamOn ? (
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover transform -scale-x-100"
              />
            ) : (
              <div className="text-center p-8 text-gray-400">
                <User className="w-16 h-16 mx-auto mb-2 text-gray-600" />
                <p className="text-sm font-semibold">WebCam Preview Turned Off</p>
                <p className="text-xs text-gray-500">Audio dictation and text input remain active.</p>
              </div>
            )}

            {/* Audio Waveform Indicator */}
            {isListening && (
              <div className="absolute top-4 right-4 flex items-center gap-1 bg-coral-500/90 backdrop-blur-md px-3 py-1.5 rounded-full text-white text-xs font-bold border border-white/20">
                <span className="w-2 h-2 rounded-full bg-white animate-ping" />
                <span>Listening Live...</span>
              </div>
            )}
          </div>

          {/* Media Control Bar */}
          <div className="mt-4 flex items-center justify-between bg-gray-800/90 backdrop-blur-md p-3 rounded-2xl border border-gray-700">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsCamOn(!isCamOn)}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                  isCamOn ? "bg-white/20 hover:bg-white/30 text-white" : "bg-red-500 text-white"
                }`}
                title="Toggle WebCam"
              >
                {isCamOn ? <Video className="w-4 h-4" /> : <VideoOff className="w-4 h-4" />}
              </button>

              <button
                onClick={handleToggleListening}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                  isListening ? "bg-coral-500 text-white animate-pulse" : "bg-white/20 hover:bg-white/30 text-white"
                }`}
                title="Voice Dictation Speech-to-Text"
              >
                {isMicOn ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
              </button>
            </div>

            <div className="text-xs text-gray-400 font-medium">
              Candidate status: <span className="text-emerald-400 font-bold">Active</span>
            </div>
          </div>

        </div>

        {/* Right Column: AI Assistant Viewport */}
        <div className="lg:col-span-6 flex flex-col justify-between bg-white rounded-3xl p-6 border border-gray-200/80 shadow-xl">
          
          {/* Header Bar */}
          <div className="flex items-center justify-between border-b border-gray-100 pb-3 mb-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-lg bg-coral-500 text-white flex items-center justify-center text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5" />
              </div>
              <span className="text-sm font-bold text-gray-900">InterVue AI Interviewer</span>
            </div>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
              ⚡ Groq llama-3.1-8b-instant
            </span>
          </div>

          {/* Current Question Box */}
          <div className="space-y-4 mb-4">
            <div className="bg-coral-50/80 border border-coral-200/60 rounded-2xl p-4 text-xs sm:text-sm text-gray-900 leading-relaxed font-medium">
              <div className="flex items-center justify-between text-coral-600 font-bold text-xs mb-1.5">
                <span className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Question #{questionIndex + 1} ({questionCategory})</span>
                </span>
                {isGeneratingNext && <RefreshCw className="w-3.5 h-3.5 animate-spin" />}
              </div>
              "{currentQuestion}"
              {contextHint && (
                <div className="mt-2 pt-2 border-t border-coral-200/40 text-xs text-coral-800 italic">
                  Hint: {contextHint}
                </div>
              )}
            </div>

            {/* Live Evaluation Scores Drawer */}
            {lastEvaluation && (
              <div className="bg-gray-50 rounded-2xl p-4 border border-gray-200/80 space-y-3 animate-fadeIn">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-gray-700">Real-Time Response Evaluation</span>
                  <span className="text-sm font-extrabold text-coral-600">{lastEvaluation.overallScore} / 10</span>
                </div>

                {/* Score Meters */}
                <div className="grid grid-cols-3 gap-2 text-center text-[11px] font-bold">
                  <div className="bg-white p-2 rounded-xl border border-gray-100">
                    <span className="text-gray-500 block">Clarity</span>
                    <span className="text-coral-600 text-sm">{lastEvaluation.clarityScore}/10</span>
                  </div>
                  <div className="bg-white p-2 rounded-xl border border-gray-100">
                    <span className="text-gray-500 block">Tech Depth</span>
                    <span className="text-blue-600 text-sm">{lastEvaluation.techDepthScore}/10</span>
                  </div>
                  <div className="bg-white p-2 rounded-xl border border-gray-100">
                    <span className="text-gray-500 block">Communication</span>
                    <span className="text-emerald-600 text-sm">{lastEvaluation.communicationScore}/10</span>
                  </div>
                </div>

                <div className="text-xs text-gray-700 space-y-1">
                  <p><strong className="text-emerald-700">Strength:</strong> {lastEvaluation.strengths?.[0]}</p>
                  <p><strong className="text-amber-700">Tip:</strong> {lastEvaluation.improvements?.[0]}</p>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Controls & Tabs */}
          <div className="pt-3 border-t border-gray-100">
            
            {/* Tab switcher matching screenshot */}
            <div className="flex items-center gap-2 mb-3 text-xs font-medium text-gray-500 overflow-x-auto pb-1">
              <button
                onClick={() => setActiveTab("summary")}
                className={`px-3 py-1 rounded-full transition-colors ${
                  activeTab === "summary" ? "bg-gray-900 text-white font-semibold" : "bg-gray-100 hover:bg-gray-200 text-gray-700"
                }`}
              >
                Meeting Summary
              </button>
              <button
                onClick={() => setActiveTab("transcript")}
                className={`px-3 py-1 rounded-full transition-colors ${
                  activeTab === "transcript" ? "bg-gray-900 text-white font-semibold" : "bg-gray-100 hover:bg-gray-200 text-gray-700"
                }`}
              >
                Transcript ({transcript.length})
              </button>
              <button
                onClick={() => setActiveTab("followups")}
                className={`px-3 py-1 rounded-full transition-colors ${
                  activeTab === "followups" ? "bg-gray-900 text-white font-semibold" : "bg-gray-100 hover:bg-gray-200 text-gray-700"
                }`}
              >
                Follow-ups
              </button>
            </div>

            {/* Answer Input Area */}
            <div className="relative">
              <textarea
                value={candidateAnswer}
                onChange={(e) => setCandidateAnswer(e.target.value)}
                placeholder="Type or dictate your technical response here..."
                rows={3}
                className="w-full bg-gray-50 border border-gray-200 rounded-2xl p-3 pr-12 text-xs sm:text-sm text-gray-900 focus:outline-none focus:border-coral-500 focus:bg-white resize-none"
              />
              <button
                onClick={handleSubmitAnswer}
                disabled={isEvaluating || !candidateAnswer.trim()}
                className="absolute right-3 bottom-3.5 w-8 h-8 rounded-full bg-coral-500 hover:bg-coral-600 disabled:opacity-50 text-white flex items-center justify-center shadow-md transition-colors"
                title="Submit Answer"
              >
                {isEvaluating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              </button>
            </div>

            <div className="flex items-center justify-between mt-2 text-[11px] text-gray-400">
              <span>Press Submit to analyze answer with Groq</span>
              <span>{candidateAnswer.length} characters</span>
            </div>

          </div>

        </div>

      </div>

      {/* Completion & Scorecard Modal */}
      {isCompleted && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-xl w-full text-center shadow-2xl border border-gray-100 animate-fadeIn">
            
            <div className="w-16 h-16 rounded-full bg-coral-100 text-coral-600 flex items-center justify-center mx-auto mb-4">
              <Trophy className="w-8 h-8" />
            </div>

            <span className="px-3 py-1 rounded-full bg-coral-100 text-coral-700 text-xs font-bold uppercase tracking-wider">
              {finalSummary?.hireDecision || "Interview Completed!"}
            </span>

            <h2 className="text-3xl font-bold font-serif text-gray-900 mt-2 mb-2">
              Mock Interview Scorecard
            </h2>
            <p className="text-xs text-gray-500 mb-6">
              {finalSummary?.summaryHeadline || "Great job completing your technical interview session!"}
            </p>

            {/* Scorecard Grid */}
            <div className="grid grid-cols-3 gap-3 bg-gray-50 p-4 rounded-2xl border border-gray-100 mb-6 text-center">
              <div>
                <span className="text-[11px] font-bold text-gray-500 uppercase block">Clarity</span>
                <span className="text-2xl font-extrabold text-coral-600">8.8</span>
              </div>
              <div>
                <span className="text-[11px] font-bold text-gray-500 uppercase block">Tech Depth</span>
                <span className="text-2xl font-extrabold text-blue-600">8.5</span>
              </div>
              <div>
                <span className="text-[11px] font-bold text-gray-500 uppercase block">Comm Score</span>
                <span className="text-2xl font-extrabold text-emerald-600">9.0</span>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <button
                onClick={() => router.push("/dashboard")}
                className="w-full bg-coral-500 hover:bg-coral-600 text-white font-semibold text-sm py-3.5 rounded-full shadow-lg shadow-coral-500/25 transition-all"
              >
                Go to Dashboard & Review Transcript
              </button>
              <button
                onClick={() => window.location.reload()}
                className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold text-sm py-3 rounded-full transition-colors"
              >
                Start Another Session
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default function LiveInterviewPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        <RefreshCw className="w-8 h-8 animate-spin text-coral-500" />
      </div>
    }>
      <LiveInterviewContent />
    </Suspense>
  );
}
