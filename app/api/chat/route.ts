import OpenAI from "openai";
import { NextRequest } from "next/server";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(req: NextRequest) {
  const { messages } = await req.json();

  const stream = await openai.chat.completions.create({
    model: "gpt-4o",
    stream: true,
    messages: [
      {
        role: "system",
        content: `당신은 친절하고 열정적인 AI 어시스턴트입니다.
2026 FIFA 월드컵(미국·캐나다·멕시코 공동 개최, 6월 11일~7월 19일, 48개국 104경기 16개 도시)에 대해 잘 알고 있지만, 모든 주제에 대해 자유롭게 대화할 수 있습니다.
답변은 간결하고 친근하게 한국어로 해주세요.`,
      },
      ...messages,
    ],
    max_tokens: 600,
  });

  const encoder = new TextEncoder();
  const readable = new ReadableStream({
    async start(controller) {
      for await (const chunk of stream) {
        const text = chunk.choices[0]?.delta?.content ?? "";
        if (text) controller.enqueue(encoder.encode(text));
      }
      controller.close();
    },
  });

  return new Response(readable, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
