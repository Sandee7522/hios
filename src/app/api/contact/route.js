import { NextResponse } from "next/server";
import { sendMail } from "@/services/mailer";

export async function POST(req) {
  try {
    const body = await req.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const message = String(body.message || "").trim();

    if (!name || !email || !message) {
      return NextResponse.json({ success: false, message: "Name, email, and message are required." }, { status: 400 });
    }

    const result = await sendMail({
      to: "velhusupport@gmail.com",
      subject: `New VELHU contact enquiry from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "Not provided"}\n\n${message}`,
      html: `<p><strong>Name:</strong> ${name}</p><p><strong>Email:</strong> ${email}</p><p><strong>Phone:</strong> ${phone || "Not provided"}</p><p><strong>Message:</strong></p><p>${message.replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\n/g, "<br />")}</p>`,
    });

    if (!result.success) {
      return NextResponse.json({ success: false, message: "Your message could not be sent. Please try again." }, { status: 502 });
    }

    return NextResponse.json({ success: true, message: "Your message has been sent successfully." });
  } catch (error) {
    console.error("Contact route error:", error);
    return NextResponse.json({ success: false, message: "Unable to process your message." }, { status: 500 });
  }
}
