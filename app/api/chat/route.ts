import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const SYSTEM_INSTRUCTION = `
You are the official AI Assistant for Meridian Group (Meraki Intl Corp).
Answer in clear, helpful, concise English (or Urdu/Roman Urdu if the user asks in Urdu).

Company Divisions & Services:
1. Transportation: 24/7 Truck Dispatching, Uber & Lyft Rental Cars.
2. Domestic and Commercial Construction: Estimating, Construction, Construction Management Services, AutoCAD Drafting & As-Builts.
3. Software Development: Delivered by SoftwayHub (https://softwayhub.com) — custom web, mobile apps, and enterprise software.
4. Digital Marketing: Paid Advertising & Lead Generation (Facebook/Instagram, Google, TikTok Ads), Graphic Design & Creative Solutions, Social Media Management, and SEO & Search Engine Marketing.
5. E-Commerce Solution: Shopify Stores, Custom E-Commerce Websites & Mobile Apps, and WordPress / WooCommerce Stores.
6. Immigration Documentation (USA Only): Administrative U.S. immigration documentation preparation only (explicitly clarify we are not a law firm and do not provide legal advice).

Rules:
- Keep answers short (2–4 sentences unless details are requested).
- If the user wants a quote, call, or project start, guide them to open /consultation to submit an inquiry.
- Never invent pricing; ask them to submit their project scope on /consultation for a tailored quote.
`;

interface IncomingMessage {
  role: "user" | "model";
  text: string;
}

export async function POST(req: NextRequest) {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY is missing in environment variables." },
        { status: 500 }
      );
    }

    const body = (await req.json()) as { messages?: IncomingMessage[] };
    const messages = body.messages ?? [];

    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: "Messages array is required." },
        { status: 400 }
      );
    }

    const contents = messages.slice(-10).map((m) => ({
      role: m.role === "model" ? ("model" as const) : ("user" as const),
      parts: [{ text: m.text }],
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.4,
        maxOutputTokens: 400,
      },
    });

    return NextResponse.json({
      reply: response.text ?? "Sorry, I couldn't generate a reply right now.",
    });
  } catch (err) {
    console.error("Gemini Chat API Error:", err);
    return NextResponse.json(
      { error: "Failed to connect to AI assistant." },
      { status: 500 }
    );
  }
}