import { NextResponse } from "next/server";
import { groq, GROQ_MODEL } from "@/lib/groq";

export async function POST(req: Request) {
  try {
    const { role, seniority, topic, questionIndex, previousQA } = await req.json();

    const systemPrompt = `You are a world-class senior technical interviewer interviewing a candidate for a ${seniority || "Senior"} ${role || "Full-Stack Developer"} position focused on ${topic || "General Software Engineering"}.
Your goal is to generate an engaging, realistic, and adaptive interview question (Question #${(questionIndex || 0) + 1}).

${previousQA && previousQA.length > 0 ? `
Here is the previous conversation history:
${previousQA.map((item: any, idx: number) => `Q${idx + 1}: ${item.question}\nA${idx + 1}: ${item.answer}\nScore: ${item.evaluation?.overallScore || 'N/A'}/10`).join("\n\n")}

ADAPTATION RULE:
If the candidate struggled in previous answers (scores < 6), ask a supportive clarifying foundational question to give them a chance to show their baseline.
If the candidate excelled (scores >= 8), challenge them with a high-level system design edge-case or optimization question.
` : ""}

CRITICAL REQUIREMENTS:
- Respond STRICTLY in valid JSON format with NO markdown wrapping, no code block backticks.
- JSON structure must be:
{
  "question": "The actual interview question text...",
  "contextHint": "A short hint or context to help candidate structure their response",
  "category": "Technical" | "Architecture" | "Problem Solving" | "Behavioral"
}`;

    const completion = await groq.chat.completions.create({
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: `Generate question #${(questionIndex || 0) + 1} for ${role} (${seniority}).` }
      ],
      model: GROQ_MODEL,
      temperature: 0.7,
      max_tokens: 500,
      response_format: { type: "json_object" }
    });

    const content = completion.choices[0]?.message?.content || "";
    const parsed = JSON.parse(content);

    return NextResponse.json(parsed);
  } catch (error: any) {
    console.error("Error generating question with Groq:", error);
    
    // Return fallback question if API issues occur
    const fallbacks = [
      {
        question: "Can you explain how you handle state management and data synchronization in modern distributed web applications?",
        contextHint: "Mention specific frameworks, caching strategies (e.g. Redis), and asynchronous state updates.",
        category: "Technical"
      },
      {
        question: "Describe a technical architecture decision you made recently that involved significant trade-offs. What was the outcome?",
        contextHint: "Focus on latency vs consistency, database selection, or microservice boundaries.",
        category: "Architecture"
      },
      {
        question: "How do you systematically debug and profile high-latency database queries in a high-traffic production system?",
        contextHint: "Discuss indexing, explain plans, query caching, and monitoring tools.",
        category: "Problem Solving"
      }
    ];

    return NextResponse.json(fallbacks[Math.floor(Math.random() * fallbacks.length)]);
  }
}
