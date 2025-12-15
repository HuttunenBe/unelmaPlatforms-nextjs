import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const apiEndpoint = process.env.NEXT_PUBLIC_CHATBOT_URL;

    if (!apiEndpoint)
      return new Response(JSON.stringify({ error: "Server error." }), {
        status: 500,
      });
    const { question } = await req.json();

    const response = await fetch(`${apiEndpoint}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question })
    });

    const data = await response.json();
    return NextResponse.json(data);
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { answer: "Oops! Something went wrong 😅" },
      { status: 500 }
    );
  }
}


