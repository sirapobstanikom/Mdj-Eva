// api/analyze.ts
import OpenAI from "openai";

export const config = { runtime: "nodejs" };

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(req: Request) {
  try {
    const { data } = await req.json();

    if (!Array.isArray(data) || data.length === 0) {
      return new Response(JSON.stringify({ error: "data is required" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    // ลดข้อมูลที่ส่งให้ AI (กัน token บาน) — ส่งเฉพาะที่จำเป็น
    const compact = data.map((p: any) => ({
      organization: p.organization,
      preKnowledge: p.preKnowledge,
      postKnowledge: p.postKnowledge,
      trainerRating: p.trainerRating,
      contentRating: p.contentRating,
      facilityRating: p.facilityRating,
      utilityRating: p.utilityRating,
      recommendationRating: p.recommendationRating,
      comments: p.comments,
    }));

    const prompt = `
คุณคือผู้ช่วยวิเคราะห์ผลประเมินการอบรม
งาน: สรุป insight + จุดเด่น/จุดควรปรับปรุง + ข้อเสนอแนะเชิงปฏิบัติ
ตอบกลับเป็น JSON เท่านั้น ตาม schema:

{
  "summary": string,
  "strengths": string[],
  "weaknesses": string[],
  "recommendations": string[],
  "topTopicsToAdd": string[],
  "sentimentOverview": { "positive": number, "neutral": number, "negative": number }
}

ข้อมูลผู้เข้าอบรม (array):
${JSON.stringify(compact)}
`;

    const r = await client.responses.create({
      model: "gpt-4.1-mini",
      input: prompt,
      temperature: 0.3,
      max_output_tokens: 900,
    });

    const text = r.output_text || "{}";

    // พยายาม parse JSON (กันโมเดลเผลอพูดเกิน)
    let parsed: any = {};
    try {
      parsed = JSON.parse(text);
    } catch {
      // fallback: ส่งข้อความดิบให้ frontend ตัดสินใจ
      parsed = { summary: text, strengths: [], weaknesses: [], recommendations: [], topTopicsToAdd: [], sentimentOverview: { positive: 0, neutral: 0, negative: 0 } };
    }

    return new Response(JSON.stringify(parsed), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (e: any) {
    return new Response(
      JSON.stringify({ error: "OpenAI request failed", detail: String(e?.message || e) }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
