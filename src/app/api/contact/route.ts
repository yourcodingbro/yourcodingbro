import { Resend } from "resend";
import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/rate-limit";
import { contactSchema } from "@/schemas/contact-schema";
import { BUDGET_OPTIONS } from "@/data/select-options";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0].trim() ??
      req.headers.get("x-real-ip") ??
      "unknown";

    const limit = checkRateLimit(ip);
    if (!limit.allowed) {
      return NextResponse.json(
        { error: "rate_limit", message: limit.message },
        { status: 429, headers: { "Retry-After": String(limit.retryAfter) } }
      );
    }

    const formData = await req.formData();
    const body = {
      name: formData.get("name"),
      email: formData.get("email"),
      budget: formData.get("budget") ?? undefined,
      message: formData.get("message"),
      phone: formData.get("phone") ?? undefined,
    };

    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request data" },
        { status: 400 }
      );
    }

    const { name, email, budget, message, phone } = parsed.data;
    const budgetLabel = budget
      ? (BUDGET_OPTIONS.find((o) => o.value === budget)?.label ?? budget)
      : "Not specified";

    const attachmentFile = formData.get("attachment");
    const attachment =
      attachmentFile instanceof File && attachmentFile.size > 0
        ? {
            filename: attachmentFile.name,
            content: Buffer.from(await attachmentFile.arrayBuffer()),
          }
        : null;

    if (!process.env.CONTACT_EMAIL) {
      console.error(
        "[ERROR /api/contact] CONTACT_EMAIL environment variable not set"
      );

      return NextResponse.json(
        { error: "Internal server error" },
        { status: 500 }
      );
    }

    const { error } = await resend.emails.send({
      from: `YourCodingBro Contact <${process.env.CONTACT_EMAIL}>`,
      to: process.env.CONTACT_EMAIL,
      replyTo: email,
      subject: `New project inquiry from ${name}`,
      ...(attachment ? { attachments: [attachment] } : {}),
      html: `
        <div style="font-family: system-ui, sans-serif; max-width: 600px; margin: 0 auto; background: #020817; color: #f0f6ff; padding: 32px; border-radius: 16px;">
          <div style="border-bottom: 1px solid #1e3a5f; padding-bottom: 24px; margin-bottom: 24px;">
            <h1 style="margin: 0; font-size: 24px; color: #38bdf8;">New Project Inquiry</h1>
            <p style="margin: 8px 0 0; color: #94a3b8; font-size: 14px;">via YourCodingBro contact form</p>
          </div>

          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px 0; color: #64748b; font-size: 13px; width: 120px;">Name</td>
              <td style="padding: 8px 0; color: #f0f6ff; font-size: 14px; font-weight: 600;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #64748b; font-size: 13px;">Email</td>
              <td style="padding: 8px 0; font-size: 14px;">
                <a href="mailto:${email}" style="color: #38bdf8;">${email}</a>
              </td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #64748b; font-size: 13px;">Budget</td>
              <td style="padding: 8px 0; color: #f0f6ff; font-size: 14px;">${budgetLabel}</td>
            </tr>
            ${
              phone
                ? `<tr>
              <td style="padding: 8px 0; color: #64748b; font-size: 13px;">Phone</td>
              <td style="padding: 8px 0; color: #f0f6ff; font-size: 14px;">${phone}</td>
            </tr>`
                : ""
            }
          </table>

          <div style="margin-top: 24px; padding: 20px; background: #0c1a2e; border: 1px solid #1e3a5f; border-radius: 12px;">
            <p style="margin: 0 0 8px; color: #64748b; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em;">Message</p>
            <p style="margin: 0; color: #cbd5e1; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${message}</p>
          </div>

          <div style="margin-top: 24px; padding-top: 24px; border-top: 1px solid #1e3a5f;">
            <a href="mailto:${email}" style="display: inline-block; padding: 12px 24px; background: #2563eb; color: white; text-decoration: none; border-radius: 8px; font-size: 14px; font-weight: 600;">
              Reply to ${name}
            </a>
          </div>
        </div>
      `,
    });

    if (error) {
      const errorText = "Failed to send email";
      console.error(`[ERROR /api/contact] ${errorText}:`, error.message);

      return NextResponse.json({ error: errorText }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
