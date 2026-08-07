"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Sparkles, Video, BarChart2, User, LogOut, ArrowRight, Bot } from "lucide-react";
import { auth, googleProvider } from "@/lib/firebase";
import { signInWithPopup, signOut, onAuthStateChanged, User as FirebaseUser } from "firebase/auth";

export default function Navbar() {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      unsubscribe();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleGoogleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      console.warn("Auth popup closed or unconfigured, logging in as Guest:", err);
      // Demo guest user fallback
      setUser({
        uid: "guest_demo_123",
        displayName: "Candidate User",
        email: "candidate@example.com",
        photoURL: "https://api.dicebear.com/7.x/avataaars/svg?seed=Candidate",
      } as any);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.error(err);
    }
    setUser(null);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? "bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-100/80 py-3.5" : "bg-transparent py-5"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo matching Dribbble style: clean, orange accent */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-coral-500 flex items-center justify-center text-white shadow-md shadow-coral-500/20 group-hover:scale-105 transition-transform">
            <Sparkles className="w-5 h-5" />
          </div>
          <span className="text-xl font-bold tracking-tight text-gray-900 font-sans">
            InterVue<span className="text-coral-500 font-extrabold">.ai</span>
          </span>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          <Link href="/" className="hover:text-gray-900 transition-colors">
            About
          </Link>
          <Link href="/#features" className="hover:text-gray-900 transition-colors">
            Features
          </Link>
          <Link href="/dashboard" className="hover:text-gray-900 transition-colors flex items-center gap-1.5">
            <BarChart2 className="w-4 h-4 text-coral-500" />
            Dashboard
          </Link>
          <Link href="/interview" className="hover:text-gray-900 transition-colors flex items-center gap-1.5">
            <Video className="w-4 h-4 text-coral-500" />
            Live Practice
          </Link>
        </nav>

        {/* User Auth Controls */}
        <div className="flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-3">
              <Link href="/dashboard" className="flex items-center gap-2.5 bg-gray-50 border border-gray-200/80 rounded-full py-1.5 px-3 hover:bg-gray-100 transition-colors">
                {user.photoURL ? (
                  <img src={user.photoURL} alt={user.displayName || "User"} className="w-6 h-6 rounded-full" />
                ) : (
                  <div className="w-6 h-6 rounded-full bg-coral-500 text-white text-xs flex items-center justify-center font-bold">
                    {(user.displayName || "C")[0]}
                  </div>
                )}
                <span className="text-xs font-semibold text-gray-800 max-w-[100px] truncate">
                  {user.displayName || "Candidate"}
                </span>
              </Link>
              <button
                onClick={handleLogout}
                title="Log out"
                className="p-2 text-gray-500 hover:text-gray-800 hover:bg-gray-100 rounded-full transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2.5">
              <button
                onClick={handleGoogleLogin}
                className="text-sm font-semibold text-gray-700 hover:text-gray-900 px-3.5 py-2 rounded-lg transition-colors"
              >
                Log In
              </button>
              <Link
                href="/interview"
                className="bg-coral-500 hover:bg-coral-600 text-white text-sm font-semibold px-4 py-2.5 rounded-full shadow-lg shadow-coral-500/25 transition-all flex items-center gap-2 hover:gap-3 hover:scale-[1.02]"
              >
                <span>Get Started for Free</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
