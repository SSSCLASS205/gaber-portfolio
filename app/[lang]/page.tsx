import Image from "next/image";
import Link from "next/link";
import content from "../HomeData";
import { SITE, pageMeta } from "../site";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  return lang === "ar"
    ? pageMeta(lang, "", "جابر سعيد | أخصائي مساحة وخرائط", "أخصائي مساحة وخرائط بخبرة في السعودية ومصر وعمان واليمن: رفع طبوغرافي، نقاط تحكم أرضي، وشبكات طرق ومياه.")
    : pageMeta(lang, "", "Gaber Said | Senior Land Surveyor in KSA, Egypt and Oman", "Senior land surveyor with experience in Saudi Arabia, Egypt, Oman and Yemen: topographic mapping, ground control, roads and water projects.");
}

export default async function Home({ params }: Props) {
  const { lang } = await params;
  const ar = lang === "ar";
  const t = ar ? content.ar : content.en;
  const s = t.skills;
  const skills = [
    [s.surveying, s.surveyingDesc], [s.software, s.softwareDesc],
    [s.deliverables, s.deliverablesDesc], [s.projectTypes, s.projectTypesDesc],
    [s.education, s.educationDesc], [s.memberships, s.membershipsDesc],
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: t.name,
    alternateName: ar ? content.en.name : content.ar.name,
    jobTitle: t.title,
    url: `${SITE}/${lang}/`,
    image: `${SITE}/image.jpeg`,
    description: t.description,
    knowsLanguage: ["ar", "en"],
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="hero">
        <div className="wrap split">
          <div>
            <h1>{t.name}</h1>
            <p className="role">{t.title}</p>
            <p>{t.description}</p>
            <Link className="btn" href={`/${lang}/ContactUs/`}>{ar ? "تواصل معنا" : "Contact us"}</Link>
          </div>
          <Image className="portrait" src="/image.jpeg" alt={`${t.name}, ${t.title}`} width={420} height={420} priority />
        </div>
      </section>

      <dl className="wrap stats">
        {[["10+", t.stats.years], ["6+", t.stats.projects], ["540+", t.stats.acres]].map(([n, label]) => (
          <div key={label}><dt>{label}</dt><dd dir="ltr">{n}</dd></div>
        ))}
      </dl>

      <section className="wrap">
        <h2>{t.experience.title}</h2>
        <p className="muted">{t.experience.company}{ar ? "، " : ", "}{t.experience.position}</p>
        <ul className="projects">
          {t.experience.projects.map((p) => (
            <li key={p.title}><h3>{p.title}</h3><p>{p.desc}</p></li>
          ))}
        </ul>
      </section>

      <section className="wrap">
        <h2>{s.title}</h2>
        <div className="grid">
          {skills.map(([h, d]) => <div key={h}><h3>{h}</h3><p>{d}</p></div>)}
        </div>
      </section>

      <section className="wrap">
        <h2>{t.languages.title}</h2>
        <div className="grid">
          <div><h3>{t.languages.arabic}</h3><p>{t.languages.arabicLevel}</p></div>
          <div><h3>{t.languages.english}</h3><p>{t.languages.englishLevel}</p></div>
        </div>
      </section>
    </main>
  );
}
