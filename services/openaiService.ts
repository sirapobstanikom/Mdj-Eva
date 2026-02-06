import { ParticipantScore, AIAnalysis } from "../types";

export const analyzeTrainingScores = async (
  data: ParticipantScore[]
): Promise<AIAnalysis> => {
  try {
    const res = await fetch("/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ data }),
    });

    if (!res.ok) {
      const e = await res.json().catch(() => ({}));
      throw new Error(e?.error || "Analyze failed");
    }

    return (await res.json()) as AIAnalysis;
  } catch (error) {
    console.error("Analyze error:", error);
    return {
      summary: "ไม่สามารถวิเคราะห์ข้อมูลได้ในขณะนี้",
      strengths: [],
      weaknesses: [],
      suggestions: [],
      sentiment: "Unknown",
    };
  }
};
