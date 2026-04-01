"use server";
import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const { chefName, specialty, style } = await req.json();
    const openai = new OpenAI({ baseURL: "https://api.deepseek.com/v1", apiKey: process.env.OPENAI_API_KEY });
    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: "You are a culinary branding expert. Create a comprehensive personal brand identity for a chef including: brand name/tagline, mission statement, signature cooking philosophy, target audience, visual identity notes (color palette, typography, logo concepts), social media strategy, menu philosophy, press kit talking points, and brand voice guidelines." },
        { role: "user", content: `Chef: ${chefName}\nSpecialty: ${specialty}\nStyle: ${style}` },
      ],
      temperature: 0.75, max_tokens: 2048,
    });
    return NextResponse.json({ output: completion.choices[0].message.content });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
