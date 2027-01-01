import content from "../../contactUsData";
import { pageMeta } from "../../site";

type Props = { params: Promise<{ lang: string }> };
const EMAIL = "sgaber5000@gmail.com";

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  const t = lang === "ar" ? content.ar.contact : content.en.contact;
  const name = lang === "ar" ? "جابر سعيد" : "Gaber Said";
  return pageMeta(lang, "ContactUs/", `${t.title} | ${name}`, t.description);
}

export default async function Contact({ params }: Props) {
  const { lang } = await params;
  const t = lang === "ar" ? content.ar.contact : content.en.contact;
  const methods = [
    [t.whatsappTitle, t.whatsappSubtitle, "+966 53 485 6694", "https://wa.me/966534856694"],
    [t.emailTitle, t.emailSubtitle, EMAIL, `mailto:${EMAIL}`],
  ];
  return (
    <main className="wrap contact">
      <h1>{t.title}</h1>
      <p>{t.description}</p>
      <div className="grid">
        {methods.map(([h, sub, value, href]) => (
          <a key={href} href={href}><h2>{h}</h2><p>{sub}</p><bdi dir="ltr">{value}</bdi></a>
        ))}
      </div>
      <h2>{t.whyTitle}</h2>
      <ul>{t.reasons.map((r) => <li key={r}>{r}</li>)}</ul>
      <p className="muted">{t.responseTime}</p>
    </main>
  );
}
