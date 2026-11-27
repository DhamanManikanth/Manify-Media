import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, brand, budgetRange, message } = body;

    const googleScriptUrl =
      process.env.GOOGLE_SCRIPT_URL ||
      process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL;

    // If Google Apps Script Webhook URL is configured, forward the data
    if (googleScriptUrl) {
      try {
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
          console.warn("Google Sheet webhook returned non-200 status:", res.status);
        }
      } catch (webhookErr) {
        console.error("Error transmitting to Google Sheets:", webhookErr);
      }
    } else {
      console.log(
        "Form submission received (configure NEXT_PUBLIC_GOOGLE_SCRIPT_URL in .env.local to save to Google Sheets):",
        { name, email, brand, budgetRange }
      );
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
