import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { createClient } from "@supabase/supabase-js";

export async function POST(req: NextRequest) {
  const { name, email, company, service, message } = await req.json();

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const errors: string[] = [];

  // Log to Google Sheets via Apps Script
  try {
    const scriptUrl = process.env.GOOGLE_SCRIPT_URL ?? "";

    if (scriptUrl.startsWith("https://script.google.com/")) {
      const response = await fetch(scriptUrl, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify({
          name,
          email,
          company: company || "",
          service: service || "",
          message,
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        errors.push(`Google Sheets: ${response.status} ${response.statusText}`);
      }
    }
  } catch (e) {
    errors.push(`Google Sheets: ${e}`);
  }

  // Log to Supabase
  try {
    const supabaseUrl = process.env.SUPABASE_URL ?? "";
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";

    if (supabaseUrl.startsWith("https://") && supabaseKey) {
      const supabase = createClient(supabaseUrl, supabaseKey);
      const { error } = await supabase.from("contact_submissions").insert({
        name,
        email,
        company: company || null,
        service: service || null,
        message,
        submitted_at: new Date().toISOString(),
      });
      if (error) errors.push(`Supabase: ${error.message}`);
    }
  } catch (e) {
    errors.push(`Supabase: ${e}`);
  }

  // Send email via Resend
  try {
    const resendKey = process.env.RESEND_API_KEY ?? "";
    if (resendKey) {
      const resend = new Resend(resendKey);
      await resend.emails.send({
        from: "Braganda Enquiries <onboarding@resend.dev>",
        to: "hello@braganda.co.uk",
        subject: `New enquiry from ${name}${company ? ` — ${company}` : ""}`,
        html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 24px;">
            <h2 style="color: #B12500; margin-bottom: 24px;">New Enquiry via braganda.co.uk</h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #eee; font-weight: bold; width: 140px; color: #1B1B1B;">Name</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #eee; color: #444;">${name}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #eee; font-weight: bold; color: #1B1B1B;">Email</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #eee; color: #444;"><a href="mailto:${email}" style="color: #B12500;">${email}</a></td>
              </tr>
              ${company ? `
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #eee; font-weight: bold; color: #1B1B1B;">Company</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #eee; color: #444;">${company}</td>
              </tr>` : ""}
              ${service ? `
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #eee; font-weight: bold; color: #1B1B1B;">Service</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #eee; color: #444;">${service}</td>
              </tr>` : ""}
              <tr>
                <td style="padding: 10px 0; font-weight: bold; vertical-align: top; color: #1B1B1B;">Message</td>
                <td style="padding: 10px 0; color: #444; line-height: 1.6;">${message.replace(/\n/g, "<br>")}</td>
              </tr>
            </table>
            <div style="margin-top: 32px; padding: 16px; background: #EFDED9; border-left: 4px solid #B12500;">
              <p style="margin: 0; font-size: 13px; color: #1B1B1B;">Reply directly to this email to respond to ${name}.</p>
            </div>
          </div>
        `,
        replyTo: email,
      });
    }
  } catch (e) {
    errors.push(`Resend: ${e}`);
  }

  return NextResponse.json({ ok: true, errors: errors.length ? errors : undefined });
}
