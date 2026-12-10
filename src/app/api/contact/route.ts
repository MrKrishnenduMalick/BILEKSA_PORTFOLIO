import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  company?: string;
  industry?: string;
  requirements?: string;
  preferredMeetingTime?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request payload." },
      { status: 400 }
    );
  }

  const name = (body.name || "").trim();
  const email = (body.email || "").trim();
  const company = (body.company || "").trim();
  const industry = (body.industry || "").trim();
  const requirements = (body.requirements || "").trim();
  const preferredMeetingTime = (body.preferredMeetingTime || "").trim();

  if (!name || !email || !company || !industry || !requirements) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please complete all required fields before submitting.",
      },
      { status: 400 }
    );
  }

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { ok: false, message: "Please provide a valid business email address." },
      { status: 400 }
    );
  }

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  const resendKey = process.env.RESEND_API_KEY;
  const resendTo = process.env.CONTACT_TO_EMAIL || "bileksa.ai@gmail.com";
  const resendFrom = process.env.CONTACT_FROM_EMAIL || "BILEKSA Website <onboarding@resend.dev>";

  // 1. Real Webhook Delivery (e.g. Formspree, Make, Zapier, Slack, CRM)
  if (webhookUrl) {
    try {
      const upstream = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          source: "bileksa-website",
          submittedAt: new Date().toISOString(),
          name,
          email,
          company,
          industry,
          requirements,
          preferredMeetingTime,
        }),
      });

      if (!upstream.ok) {
        return NextResponse.json(
          {
            ok: false,
            configured: true,
            message:
              "The configured form delivery webhook rejected the request. Please try again shortly.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        configured: true,
        message:
          "Your private AI demo request has been delivered. We will follow up with confirmed time options.",
      });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          configured: true,
          message: "Unable to reach the configured submission service. Please try again.",
        },
        { status: 502 }
      );
    }
  }

  // 2. Real Email Delivery via Resend API
  if (resendKey && resendTo) {
    try {
      const emailRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: resendFrom,
          to: [resendTo],
          reply_to: email,
          subject: `BILEKSA Private Demo Request — ${company} (${industry})`,
          text: [
            `Name: ${name}`,
            `Business Email: ${email}`,
            `Company: ${company}`,
            `Industry: ${industry}`,
            `Preferred Meeting Time: ${preferredMeetingTime || "Not specified"}`,
            "",
            "Requirements:",
            requirements,
          ].join("\n"),
        }),
      });

      if (!emailRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            configured: true,
            message: "Email delivery service returned an error. Please try again shortly.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        configured: true,
        message:
          "Your private AI demo request has been sent. We will respond with confirmed meeting options.",
      });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          configured: true,
          message: "Could not reach the email delivery service. Please try again.",
        },
        { status: 502 }
      );
    }
  }

  // Honest unconfigured backend response — never fake submission success
  return NextResponse.json(
    {
      ok: false,
      configured: false,
      recipientEmail: resendTo,
      message:
        "All form fields validated cleanly, but a live server delivery integration (CONTACT_WEBHOOK_URL or RESEND_API_KEY) is not connected in this environment yet. You can send your request directly to bileksa.ai@gmail.com below.",
    },
    { status: 503 }
  );
}
