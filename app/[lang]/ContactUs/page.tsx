import ContactClient from "./ContactClient";

// Required for S3 Static Export
export async function generateStaticParams() {
  return [
    { lang: 'en' },
    { lang: 'ar' }
  ];
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return <ContactClient lang={lang} />;
}