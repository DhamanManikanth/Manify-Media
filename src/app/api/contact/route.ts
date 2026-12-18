import { NextResponse } from "next/server";

const DEFAULT_GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbw-F_Vw4OEV8CmuRhkXAGxtEfpNt-hk3kci6ixYqp03fQJ2WaryDhNHJIkSmYLUOOLbyA/exec";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, brand, budgetRange, message } = body;

    const googleScriptUrl =
      process.env.GOOGLE_SCRIPT_URL ||
      process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL ||
      DEFAULT_GOOGLE_SCRIPT_URL;

    // Forward the inquiry to Google Apps Script Webhook
    if (googleScriptUrl) {
      const payload = {
        timestamp: new Date().toISOString(),
        name: name || "",
        email: email || "",
        brand: brand || "",
        budgetRange: budgetRange || "",
        message: message || "",
      };

      const res = await fetch(googleScriptUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
        redirect: "follow",
      });

      if (!res.ok) {
        const errorText = await res.text().catch(() => "");
        console.warn("Google Sheet webhook returned non-200 status:", res.status, errorText);
        return NextResponse.json(
          { success: false, error: `Google Sheet webhook returned ${res.status}` },
          { status: 502 }
        );
      }
    }

    return NextResponse.json({
      success: true,
      message: "Inquiry received successfully",
    });
  } catch (error) {
    console.error("Error in /api/contact:", error);
    return NextResponse.json(
      { success: false, error: "Failed to process inquiry" },
      { status: 500 }
    );
  }
}
