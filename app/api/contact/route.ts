import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/contact-schema";
import ContactEmail from "@/emails/ContactEmail";
import { siteConfig } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  let payload: unknown;
  try {
    payload = await req.json();
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Champs invalides.",
        issues: parsed.error.issues.map((i) => ({
          path: i.path.join("."),
          message: i.message,
        })),
      },
      { status: 422 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL ?? siteConfig.email;
  const from =
    process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>";

  if (!apiKey) {
    return NextResponse.json(
      {
        error:
          "Service d'envoi indisponible pour le moment. Contactez-moi directement à " +
          siteConfig.email +
          ".",
      },
      { status: 500 }
    );
  }

  const { name, email, subject, message } = parsed.data;
  const cleanSubject = subject && subject.trim() !== "" ? subject : undefined;

  try {
    const resend = new Resend(apiKey);
    const result = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: cleanSubject
        ? `[Portfolio] ${cleanSubject}`
        : `[Portfolio] Nouveau message de ${name}`,
      react: ContactEmail({
        name,
        email,
        subject: cleanSubject,
        message,
      }),
    });

    if (result.error) {
      return NextResponse.json(
        { error: "Envoi impossible, réessayez plus tard." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Erreur serveur lors de l'envoi." },
      { status: 500 }
    );
  }
}
