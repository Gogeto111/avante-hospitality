import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, company, email, phone, message } = body;

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email address." },
        { status: 400 }
      );
    }

    // Sanitize inputs
    const sanitized = {
      name: name.trim().slice(0, 200),
      company: (company || "").trim().slice(0, 200),
      email: email.trim().slice(0, 200),
      phone: (phone || "").trim().slice(0, 50),
      message: message.trim().slice(0, 5000),
    };

    // TODO: Integrate with email service (SendGrid, Resend, etc.)
    // For now, log the submission
    console.log("Contact form submission:", sanitized);

    return NextResponse.json(
      { success: true, message: "Message received. We will get back to you shortly." },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 }
    );
  }
}
