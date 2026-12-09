import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const appName = typeof body.appName === "string" ? body.appName : "Uygulama";

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Lütfen geçerli bir e-posta adresi girin." },
        { status: 400 }
      );
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const fromEmail =
      process.env.WAITLIST_FROM_EMAIL ?? "onboarding@resend.dev";

    if (resendApiKey) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [email],
          subject: `${appName} Beta Bekleme Listesi`,
          html: `<p>Merhaba,</p><p><strong>${appName}</strong> beta listesine kaydınız alındı. Yeni test bağlantıları açıldığında size haber vereceğiz.</p>`,
        }),
      });

      if (!res.ok) {
        return NextResponse.json(
          { error: "E-posta servisi şu an yanıt vermiyor." },
          { status: 502 }
        );
      }
    }

    return NextResponse.json({
      ok: true,
      message: `${appName} beta listesine kaydınız alındı.`,
    });
  } catch {
    return NextResponse.json(
      { error: "İstek işlenirken bir hata oluştu." },
      { status: 400 }
    );
  }
}
