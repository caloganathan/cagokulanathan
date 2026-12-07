import { NextResponse } from "next/server";
import { Resend } from "resend";
import { enquiryInbox, turnstileOk } from "@/lib/turnstile";
import { contactSchema } from "@/lib/validators";

export const dynamic = "force-dynamic";

const acknowledgement = [
  "Hello there!",
  "",
  "Thank you for reaching out to JK Advisory. We acknowledge that we have received your message and noted the contents. We shall respond to you within 24 hours (IST).",
  "",
  "Best regards,",
  "JK Advisory Team",
].join("\n");

const acknowledgementHtml = `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#0e1a14">
<p>Hello there!</p>
<p>Thank you for reaching out to JK Advisory. We acknowledge that we have received your message and noted the contents. We shall respond to you within 24 hours (IST).</p>
<p>Best regards,<br>JK Advisory Team</p>
</div>`;

export async function POST(request: Request) {
  const json = await request.json().catch(() => null);
  const parsed = contactSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ message: "Check the required fields, including consent." }, { status: 400 });
  }
  if (parsed.data.website) {
    return NextResponse.json({ message: "Received." });
  }
  if (!(await turnstileOk(parsed.data.turnstileToken, request.headers.get("cf-connecting-ip")))) {
    return NextResponse.json({ message: "The spam check failed. Please retry." }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY;
  const to = enquiryInbox();
  const from = process.env.RESEND_FROM || "";
  if (!key || !to || !from) {
    return NextResponse.json(
      {
        message:
          "The enquiry is valid, and email delivery is not configured on this server yet. Use the email or booking link once they are published, or try again after setup.",
      },
      { status: 503 },
    );
  }

  const resend = new Resend(key);
  const text = [
    `Name: ${parsed.data.name}`,
    `Email: ${parsed.data.email}`,
    `Company: ${parsed.data.company}`,
    `Role: ${parsed.data.role}`,
    `Segment: ${parsed.data.segment}`,
    `State: ${parsed.data.state}`,
    `Channel: ${parsed.data.channel}`,
    "",
    parsed.data.problem,
  ].join("\n");

  await resend.emails.send({
    from,
    to,
    replyTo: parsed.data.email,
    subject: `Enquiry from ${parsed.data.name} (${parsed.data.segment})`,
    text,
  });

  await resend.emails.send({
    from,
    to: parsed.data.email,
    replyTo: to,
    subject: "Thank you for contacting JK Advisory",
    text: acknowledgement,
    html: acknowledgementHtml,
  });

  return NextResponse.json({ message: "Thank you. Your enquiry has reached JK Advisory. We shall respond within 24 hours (IST)." });
}
