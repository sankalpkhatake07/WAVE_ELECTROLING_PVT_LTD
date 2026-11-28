import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { fullName, companyName, email, phoneNumber, serviceInterestedIn, projectRequirements } = body;

    // Strict validation
    if (!fullName || !companyName || !email || !phoneNumber || !projectRequirements) {
      return NextResponse.json(
        { success: false, message: "All required fields must be completed." },
        { status: 400 }
      );
    }

    // Basic email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    console.log("=== NEW TECHNICAL PROJECT ENQUIRY ===");
    console.log("Full Name:", fullName);
    console.log("Company:", companyName);
    console.log("Email:", email);
    console.log("Phone:", phoneNumber);
    console.log("Service Interested:", serviceInterestedIn);
    console.log("Requirements:", projectRequirements);
    console.log("=====================================");

    return NextResponse.json({
      success: true,
      message: "Enquiry received successfully. Our engineering team will contact you shortly.",
    });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { success: false, message: "An unexpected error occurred while processing your enquiry." },
      { status: 500 }
    );
  }
}
