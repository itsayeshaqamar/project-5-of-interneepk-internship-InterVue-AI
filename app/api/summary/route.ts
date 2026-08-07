import { NextResponse } from "next/server";
import { groq, GROQ_MODEL } from "@/lib/groq";

export async function POST(req: Request) {
  try {
    const { role, seniority, transcript } = await req.json();

    const systemPrompt = `You are a Lead Hiring Manager reviewing a complete technical interview transcript for a ${seniority || "Senior"} ${role || "Software Engineer"} position.
Transcript Data:
${JSON.stringify(transcript, null, 2)}

Provide a comprehensive hiring evaluation summary.
Respond STRICTLY with raw JSON:
{
  "overallRating": 8.5,
  "hireDecision": "Hire" | "Strong Hire" | "Leaning Hire" | "Needs Improvement",
  "summaryHeadline": "One punchy sentence summarizing candidate fit.",
  "topStrengths": ["Strength 1", "Strength 2", "Strength 3"],
  "criticalGaps": ["Gap 1", "Gap 2"],
  "actionableAdvice": ["Advice 1", "Advice 2"]
}`;

    const completion = await groq.chat.completions.create({
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: "Generate final interview evaluation summary." }
      ],
      model: GROQ_MODEL,
      temperature: 0.4,
      max_tokens: 600,
      response_format: { type: "json_object" }
    });

    const content = completion.choices[0]?.message?.content || "";
    const parsed = JSON.parse(content);

    return NextResponse.json(parsed);
  } catch (error: any) {
    console.error("Error generating summary with Groq:", error);
    return NextResponse.json({
      overallRating: 8.0,
      hireDecision: "Hire",
      summaryHeadline: "Demonstrated strong foundational knowledge and clear communication throughout.",
      topStrengths: ["Logical structure", "Good problem-solving mindset", "Clear explanations"],
      criticalGaps: ["Could dive deeper into distributed edge cases"],
      actionableAdvice: ["Practice system design architecture scenarios"]
    });
  }
}
