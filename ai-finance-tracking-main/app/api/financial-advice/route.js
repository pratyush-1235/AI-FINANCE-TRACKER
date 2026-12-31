import OpenAI from "openai";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(request) {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: "Financial advice is not configured." },
      { status: 503 }
    );
  }

  try {
    const body = await request.json();
    const values = [body.totalBudget, body.totalIncome, body.totalSpend];

    if (!values.every((value) => Number.isFinite(Number(value)) && Number(value) >= 0)) {
      return NextResponse.json({ error: "Invalid financial totals." }, { status: 400 });
    }

    const client = new OpenAI({ apiKey });
    const completion = await client.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "user",
          content: [
            "Give concise, general budgeting guidance based on these totals.",
            "Do not present this as professional financial advice.",
            `Total budget: ${Number(body.totalBudget)} USD`,
            `Total income: ${Number(body.totalIncome)} USD`,
            `Total expenses: ${Number(body.totalSpend)} USD`,
          ].join("\n"),
        },
      ],
      max_tokens: 180,
    });

    return NextResponse.json({
      advice: completion.choices[0]?.message?.content ?? "",
    });
  } catch (error) {
    console.error("Financial advice request failed:", error);
    return NextResponse.json(
      { error: "Unable to generate financial advice." },
      { status: 500 }
    );
  }
}
