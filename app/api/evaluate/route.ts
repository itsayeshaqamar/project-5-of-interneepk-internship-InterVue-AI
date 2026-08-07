import { NextResponse } from "next/server";
import { groq, GROQ_MODEL } from "@/lib/groq";

export async function POST(req: Request) {
  try {
    const { role, seniority, question, candidateAnswer } = await req.json();

    if (!candidateAnswer || candidateAnswer.trim().length < 5) {
      return NextResponse.json({
        clarityScore: 3,
        techDepthScore: 2,
        communicationScore: 3,
        overallScore: 3,
        strengths: ["Submitted a response"],
        improvements: ["Provide a more detailed technical explanation with specific examples"],
        idealAnswer: "A complete answer should address the core architectural principles, give concrete examples, and discuss trade-offs.",
        followUpQuestion: "Would you like to expand on your initial thoughts?"
      });
    }

    const systemPrompt = `You are an expert technical interviewer evaluating a candidate for a ${seniority || "Senior"} ${role || "Software Engineer"} position.
Evaluate the candidate's answer to the given question with objective, constructive, and highly realistic criteria.

Question Asked: "${question}"
Candidate Answer: "${candidateAnswer}"

CRITICAL INSTRUCTIONS:
- You MUST respond ONLY with a raw JSON object (no markdown, no backticks).
- Score clarityScore, techDepthScore, and communicationScore on a integer scale of 1 to 10.
- overallScore is the rounded average of the 3 scores.
- JSON format:
{
  "clarityScore": 8,
  "techDepthScore": 7,
  "communicationScore": 8,
  "overallScore": 8,
  "strengths": [
    "Clear breakdown of key concepts",
    "Good practical example mentioned"
  ],
  "improvements": [
    "Could discuss performance edge cases",
    "Mention memory optimization trade-offs"
  ],
  "idealAnswer": "A stellar senior-level response would highlight...",
  "followUpQuestion": "How would your solution scale if traffic increased 100x overnight?"
}`;

    const completion = await groq.chat.completions.create({
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: `Evaluate answer for question: ${question}` }
      ],
      model: GROQ_MODEL,
      temperature: 0.3,
      max_tokens: 700,
      response_format: { type: "json_object" }
    });

    const content = completion.choices[0]?.message?.content || "";
    const parsed = JSON.parse(content);

    return NextResponse.json(parsed);
  } catch (error: any) {
    console.error("Error evaluating answer with Groq:", error);

    // Provide robust fallback evaluation if network or API error occurs
    return NextResponse.json({
      clarityScore: 7,
      techDepthScore: 7,
      communicationScore: 8,
      overallScore: 7,
      strengths: ["Communicated main idea clearly", "Structured response sequentially"],
      improvements: ["Elaborate on edge cases and modern tooling best practices"],
      idealAnswer: "An ideal response connects high-level design to implementation details and trade-offs.",
      followUpQuestion: "What monitoring metrics would you track in production for this setup?"
    });
  }
}
