import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      fullName,
      companyName,
      workEmail,
      phoneNumber,
      projectLocation,
      requiredService,
      numberOfTechnicians,
      preferredDate,
      projectUrgency,
      projectDescription,
      additionalRequirements,
    } = body;

    // Validate required fields
    if (!fullName || !workEmail || !projectLocation || !requiredService || !projectDescription) {
      return NextResponse.json(
        { error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(workEmail)) {
      return NextResponse.json(
        { error: "Invalid email address." },
        { status: 400 }
      );
    }

    // Sanitize
    const sanitized = {
      fullName: fullName.trim().slice(0, 200),
      companyName: (companyName || "").trim().slice(0, 200),
      workEmail: workEmail.trim().slice(0, 200),
      phoneNumber: (phoneNumber || "").trim().slice(50),
      projectLocation: projectLocation.trim().slice(0, 300),
      requiredService: requiredService.trim().slice(0, 200),
      numberOfTechnicians: Math.min(Math.max(parseInt(numberOfTechnicians) || 1, 1), 50),
      preferredDate: preferredDate || null,
      projectUrgency: (projectUrgency || "Standard").trim().slice(0, 50),
      projectDescription: projectDescription.trim().slice(0, 5000),
      additionalRequirements: (additionalRequirements || "").trim().slice(0, 5000),
    };

    // TODO: Integrate with email/CRM
    console.log("Technician request:", sanitized);

    return NextResponse.json(
      { success: true, message: "Technician request submitted. We will contact you shortly." },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 }
    );
  }
}
