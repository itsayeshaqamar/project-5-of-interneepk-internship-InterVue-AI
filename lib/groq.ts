import { Groq } from "groq-sdk";

const apiKey = process.env.GROQ_API_KEY || process.env.Groq_API_Key || "";

export const groq = new Groq({
  apiKey: apiKey,
});

export const GROQ_MODEL = process.env.NEXT_PUBLIC_GROQ_MODEL || "llama-3.1-8b-instant";

export interface EvaluationResult {
  clarityScore: number;
  techDepthScore: number;
  communicationScore: number;
  overallScore: number;
  strengths: string[];
  improvements: string[];
  idealAnswer: string;
  followUpQuestion: string;
}

export interface QuestionGenResponse {
  question: string;
  contextHint: string;
  category: "Technical" | "Architecture" | "Problem Solving" | "Behavioral";
}
