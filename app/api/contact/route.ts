import { NextResponse } from "next/server";

export const runtime = "edge";

type ContactBody = {
  name?: string;
  email?: string;
  message?: string;
  botcheck?: string;
};

export async function POST(request: Request) {
  const accessKey = process.env.WEB3FORMS_ACCESS_KEY;

  if (!accessKey) {
    return NextResponse.json(
      {
        error:
          "Contact form is not configured. Add WEB3FORMS_ACCESS_KEY to .env.local",
      },
      { status: 503 }
    );
  }

  try {
    const body = (await request.json()) as ContactBody;

    if (body.botcheck) {
      return NextResponse.json({ ok: true });
    }

    const name = body.name?.trim();
    const email = body.email?.trim();
    const message = body.message?.trim();

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: accessKey,
        name,
        email,
        message,
        subject: `Portfolio contact from ${name}`,
        from_name: "SUDHANSHU OS",
        replyto: email,
      }),
    });

    const data = (await res.json()) as { success?: boolean; message?: string };

    if (!res.ok || !data.success) {
      return NextResponse.json(
        { error: data.message ?? "Failed to send message" },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
