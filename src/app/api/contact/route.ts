import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/db/schema";
import { isLaohiInquiry, sendInquiryNotification } from "@/lib/mailer";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { type, company_name, contact_name, email, phone, country, subject, message, product_id } = body;

    if (!contact_name || !email || !subject || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Save to database — LaOhi(www.laohicare.com) 문의는 전용 문의함으로 나눈다.
    const db = getDb();
    if (isLaohiInquiry(type)) {
      db.prepare(`
        INSERT INTO laohi_inquiries (type, company_name, contact_name, email, phone, country, subject, message)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `).run(type, company_name || "", contact_name, email, phone || "", country || "", subject, message);
    } else {
      db.prepare(`
        INSERT INTO inquiries (type, company_name, contact_name, email, phone, country, product_id, subject, message)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(type || "general", company_name || "", contact_name, email, phone || "", country || "", product_id || null, subject, message);
    }

    // Send email notification (non-blocking — don't fail the request if email fails)
    sendInquiryNotification({
      type: type || "general",
      company_name: company_name || "",
      contact_name,
      email,
      phone: phone || "",
      country: country || "",
      subject,
      message,
      product_id,
    }).catch((err) => {
      console.error("Failed to send email notification:", err);
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
