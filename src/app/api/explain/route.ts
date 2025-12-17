import { NextRequest, NextResponse } from "next/server";
import { model } from "@/lib/gemini";

export async function POST(req: NextRequest) {
    try {
        const { text, mode } = await req.json();

        if (!text) {
            return NextResponse.json(
                { error: "Text is required" },
                { status: 400 }
            );
        }

        if (text.length > 5000) {
            return NextResponse.json(
                { error: "Text is too long (max 5000 characters)" },
                { status: 400 }
            );
        }

        let styleDescription = "";

        switch (mode) {
            case "10yo":
                styleDescription = "Explain like I'm 10 years old. Simple words, fun analogies, short sentences. Avoid jargon.";
                break;
            case "new":
                styleDescription = "I'm new to this. Beginner-friendly but professional. Define terms clearly. Focus on the 'why' and 'how'.";
                break;
            case "expert":
                styleDescription = "I'm experienced. Concise, high-density information. Skip basics. Use industry-standard terminology. Focus on nuance and implications.";
                break;
            case "gossip":
                styleDescription = "Gossip Mode. Casual, conversational, slightly dramatic/sassy (but accurate). Use slang like 'tea', 'vibes', 'red flag'. Make it sound like a friend spilling secrets.";
                break;
            default:
                styleDescription = "General Clarity. Clear, neutral, structured.";
        }

        const prompt = `You are an expert at explaining complex topics clearly and accurately.

Explain the following content in the requested style.

Rules:
- Be clear and structured
- Use simple language when required
- Avoid unnecessary jargon
- Do not invent facts
- If the input is unclear, say so

Style: ${styleDescription}

Content:
"${text}"

Output purely the explanation in a structured format (Markdown). Use bullet points, bold text for key terms, and clear sections.
`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const explanation = response.text();

        return NextResponse.json({ explanation });
    } catch (error: any) {
        console.error("Error generating explanation:", error);
        // Log more specific details if available
        if (error.response) {
            console.error("Gemini API Error details:", error.response);
        }
        return NextResponse.json(
            { error: "The clarity engine is temporarily overloaded. Please try again in 10 seconds." }, // Generic, calm message
            { status: 500 }
        );
    }
}
