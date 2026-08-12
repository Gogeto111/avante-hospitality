import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      fullName,
      email,
      phone,
      city,
      state,
      country,
      technicalSkills,
      yearsOfExperience,
      certifications,
      availability,
      preferredProjectTypes,
    } = body;

    // Validate required fields
    if (!fullName || !email || !phone || !city || !country || !yearsOfExperience || !availability) {
      return NextResponse.json(
        { error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email address." },
        { status: 400 }
      );
    }

    // Sanitize
    const sanitized = {
      fullName: fullName.trim().slice(0, 200),
      email: email.trim().slice(0, 200),
      phone: phone.trim().slice(0, 50),
      city: city.trim().slice(0, 100),
      state: (state || "").trim().slice(0, 100),
      country: country.trim().slice(0, 100),
      technicalSkills: Array.isArray(technicalSkills) ? technicalSkills.slice(0, 20) : [],
      yearsOfExperience: Math.min(Math.max(parseInt(yearsOfExperience) || 1, 1), 40),
      certifications: (certifications || "").trim().slice(0, 500),
      availability: availability.trim().slice(0, 50),
      preferredProjectTypes: Array.isArray(preferredProjectTypes) ? preferredProjectTypes.slice(0, 20) : [],
    };

    // TODO: Integrate with email/CRM
    console.log("Technician application:", sanitized);

    return NextResponse.json(
      { success: true, message: "Application submitted. We will review and contact you." },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 }
    );
  }
}
