import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const fullName = String(body.fullName || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const companyName = String(body.companyName || "").trim();
    const subject = String(body.subject || "").trim();
    const message = String(body.message || "").trim();

    if (fullName.length < 2) {
      return NextResponse.json(
        { error: "Please enter your full name." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (phone.length < 6) {
      return NextResponse.json(
        { error: "Please provide a valid phone number." },
        { status: 400 }
      );
    }

    if (subject.length < 3) {
      return NextResponse.json(
        { error: "Please enter an enquiry subject." },
        { status: 400 }
      );
    }

    if (message.length < 10) {
      return NextResponse.json(
        { error: "Please describe your irrigation requirement (at least 10 characters)." },
        { status: 400 }
      );
    }

    // In production, connect this payload to your CRM, SMTP relay, or webhook via environment variables.
    const referenceId = `DI-${Date.now().toString(36).toUpperCase()}`;

    return NextResponse.json({
      success: true,
      referenceId,
      received: { fullName, email, companyName, subject },
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process your enquiry right now. Please try again." },
      { status: 500 }
    );
  }
}
