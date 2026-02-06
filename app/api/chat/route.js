// app/api/chat/route.js
import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

// Force server runtime
export const runtime = "nodejs";

// Initialize Gemini (SERVER SIDE ONLY)
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function POST(req) {
  try {
    // 🔑 Check API key
    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY is not set on server" },
        { status: 500 }
      );
    }

    // 📥 Parse request body
    const body = await req.json();
    const prompt = body?.prompt || "";
    const history = Array.isArray(body?.history) ? body.history : [];

    // 🛑 Input validation
    if (!prompt.trim()) {
      return NextResponse.json(
        { error: "Prompt is required" },
        { status: 400 }
      );
    }

    if (prompt.length > 2000) {
      return NextResponse.json(
        { error: "Prompt too long (max 2000 characters)" },
        { status: 400 }
      );
    }

    // 🧠 System instruction (DSA instructor)
    const systemInstruction = `You are a data structures and algorithms instructor.
You will only reply to problems and questions related to data structures and algorithms.
If the question is not related to data structures and algorithms reply with:
"I am designed to answer questions related to data structures and algorithms only."
Be concise, give clear explanations, and when needed provide example code in C++/Java/Python (specify language if user asks).`;

    // 🧩 Build contents array (Gemini format)
    const contents = [];

    for (const h of history) {
      contents.push({
        role: h.role === "user" ? "user" : "model",
        parts: [{ text: String(h.text || "") }],
      });
    }

    contents.push({
      role: "user",
      parts: [{ text: prompt }],
    });

    // 🤖 Get model
    const model = genAI.getGenerativeModel({
      model: "gemini-2.0-flash",
      systemInstruction,
    });

    // ⚡ SINGLE Gemini call (NO retries)
    const result = await model.generateContent({
      contents,
      generationConfig: {
        temperature: 0.2,
        maxOutputTokens: 800,
      },
    });

    // 📤 Extract response safely
    const assistantText =
      result?.response?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "No response received.";

    // ✅ Success response
    return NextResponse.json({
      text: assistantText,
    });

  } catch (err) {
    console.error("Gemini API error:", err);

    // 🚫 Quota / rate limit handling
    if (err?.status === 429 || String(err?.message).includes("429")) {
      return NextResponse.json(
        { error: "Gemini quota exceeded. Please try again later." },
        { status: 429 }
      );
    }

    // ❌ Generic server error
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
