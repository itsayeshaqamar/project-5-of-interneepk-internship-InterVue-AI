import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut as firebaseSignOut, onAuthStateChanged, User } from "firebase/auth";
import { getFirestore, collection, addDoc, getDocs, query, where, orderBy, doc, getDoc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "AIzaSyDemoKeyForMockInterviewPlatform2026",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "mock-interview-ai.firebaseapp.com",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "mock-interview-ai",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "mock-interview-ai.appspot.com",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "123456789012",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "1:123456789012:web:demo123456789",
};

// Initialize Firebase safely
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();

export interface InterviewSession {
  id?: string;
  userId: string;
  role: string;
  seniority: string;
  topic: string;
  date: string;
  totalScore: number;
  clarityScore: number;
  techScore: number;
  commScore: number;
  questionsCount: number;
  transcript: Array<{
    question: string;
    answer: string;
    evaluation: {
      clarity: number;
      techDepth: number;
      communication: number;
      strengths: string[];
      improvements: string[];
      idealAnswer: string;
    };
  }>;
}

// Session store helper (Firestore with LocalStorage fallback for zero-friction demo)
export async function saveInterviewSession(sessionData: Omit<InterviewSession, "id">): Promise<string> {
  try {
    const docRef = await addDoc(collection(db, "interview_sessions"), {
      ...sessionData,
      createdAt: new Date().toISOString(),
    });
    return docRef.id;
  } catch (error) {
    console.warn("Firestore save fallback to localStorage:", error);
    const existing = JSON.parse(localStorage.getItem("mock_interview_sessions") || "[]");
    const newSession = {
      ...sessionData,
      id: "local_" + Date.now(),
      createdAt: new Date().toISOString(),
    };
    existing.unshift(newSession);
    localStorage.setItem("mock_interview_sessions", JSON.stringify(existing));
    return newSession.id;
  }
}

export async function getUserInterviewSessions(userId: string): Promise<InterviewSession[]> {
  try {
    const q = query(
      collection(db, "interview_sessions"),
      where("userId", "==", userId)
    );
    const snapshot = await getDocs(q);
    const sessions: InterviewSession[] = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as InterviewSession));
    return sessions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  } catch (error) {
    console.warn("Firestore read fallback to localStorage:", error);
    const existing = JSON.parse(localStorage.getItem("mock_interview_sessions") || "[]");
    return existing;
  }
}
