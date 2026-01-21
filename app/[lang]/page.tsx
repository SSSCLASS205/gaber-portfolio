import { Metadata } from 'next';
import HomeClient from "./HomeClient";

export async function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'ar' }];
}

// إضافة الـ SEO هنا
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const isArabic = lang === "ar";

  return {
    title: isArabic 
      ? "جابر سعيد | خبير مساحة هندسية خبرة 20 عاماً" 
      : "Gaber Said | Senior Land Surveyor - 20+ Years Experience",
    description: isArabic 
      ? "خبير مساحة أراضي بخبرة دولية في السعودية ومصر وعمان. متخصص في الرفع الطبوغرافي، شبكات الطرق، ومشروعات AAW."
      : "Expert Land Surveyor with 20+ years of experience in KSA, Egypt, and Oman. Specialist in topographic mapping and urban development.",
    alternates: {
      languages: {
        'ar': '/ar',
        'en': '/en',
      },
    },
    openGraph: {
      title: isArabic ? "جابر سعيد - خبير مساحة" : "Gaber Said - Surveying Expert",
      description: isArabic ? "خبرة 20 عاماً في المشروعات الكبرى" : "20 years of experience in mega projects",
      images: ['/image.jpeg'],
    }
  };
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return <HomeClient lang={lang} />;
}