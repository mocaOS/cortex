import { NextRequest, NextResponse } from "next/server";

// In-memory storage for demo purposes
// In production, replace with a database or email service (Resend, Loops, etc.)
const waitlist = new Set<string>();

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();

    // Validate email
    if (!email || typeof email !== "string") {
      return NextResponse.json(
        { error: "Email is required" },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 }
      );
    }

    // Check for duplicates
    if (waitlist.has(email.toLowerCase())) {
      return NextResponse.json(
        { message: "You're already on the waitlist!" },
        { status: 200 }
      );
    }

    // Add to waitlist
    waitlist.add(email.toLowerCase());

    // In production, you would:
    // 1. Store in database
    // 2. Send confirmation email via Resend/Loops
    // 3. Add to CRM/marketing tool
    
    console.log(`[Waitlist] New signup: ${email}`);
    console.log(`[Waitlist] Total signups: ${waitlist.size}`);

    return NextResponse.json(
      { message: "Successfully joined the waitlist!" },
      { status: 200 }
    );
  } catch (error) {
    console.error("[Waitlist] Error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function GET() {
  // Return count for admin purposes (you'd want to protect this in production)
  return NextResponse.json({ count: waitlist.size });
}
