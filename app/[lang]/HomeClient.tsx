"use client";

import content from '../HomeData';

export default function HomeClient({ lang }: { lang: string }) {
  const isArabic = lang === "ar";
  const t = isArabic ? content.ar : content.en;

  return (
    <>
      {/* 1. SEO Structured Data (JSON-LD) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "name": isArabic ? "جابر سعيد" : "Gaber Said",
            "jobTitle": isArabic ? "اخصائي مساحه وخرائط" : "Senior Land Surveyor",
            "url": "https://gaber-civil.vercel.app/", // استبدله برابط موقعك الحقيقي لاحقاً
            "image": "https://gaber-civil.vercel.app/image.jpeg",
            "address": {
              "@type": "PostalAddress",
              "addressCountry": isArabic ? "مصر" : "Egypt"
            },
            "worksFor": {
              "@type": "Organization",
              "name": "AAW Consulting Engineers"
            },
            "description": t.description
          })
        }}
      />

      {/* 2. Main Page Content */}
      <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 dark:from-slate-950 dark:via-blue-950 dark:to-slate-900 transition-all duration-500 pt-24">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-16">

          {/* HERO SECTION */}
          <section className={`relative bg-gradient-to-br from-blue-600 to-blue-800 dark:from-blue-700 dark:to-blue-900 rounded-3xl shadow-2xl p-8 sm:p-12 mb-12 overflow-hidden transition-all duration-500 ${isArabic ? 'text-right' : 'text-left'}`}>
            <div className="absolute top-0 right-0 w-64 h-64 bg-white dark:bg-white opacity-5 rounded-full -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-white dark:bg-white opacity-5 rounded-full -ml-48 -mb-48"></div>
            
            <div className={`relative flex flex-col md:flex-row items-center gap-10 ${isArabic ? 'md:flex-row-reverse' : ''}`}>
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-yellow-400 to-orange-500 dark:from-yellow-500 dark:to-orange-600 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-300"></div>
                <img
                  src="/image.jpeg"
                  alt={isArabic ? "جابر سعيد خبير مساحة" : "Gaber Said Land Surveyor"}
                  className="relative rounded-2xl shadow-2xl object-cover w-64 h-64 sm:w-80 sm:h-80 border-4 border-white dark:border-gray-700"
                />
              </div>
              <div className={`${isArabic ? 'text-center md:text-right' : 'text-center md:text-left'} text-white flex-1`}>
                <h1 className="text-5xl sm:text-6xl font-black mb-3 tracking-tight">
                  {t.name}
                </h1>
                <div className="inline-block bg-yellow-400 dark:bg-yellow-500 text-blue-900 dark:text-blue-950 px-6 py-2 rounded-full font-bold text-lg mb-6 shadow-lg">
                  {t.title}
                </div>
                <p className="text-blue-50 dark:text-blue-100 leading-relaxed text-lg sm:text-xl font-light">
                  {t.description}
                </p>
              </div>
            </div>
          </section>

          {/* STATS BAR */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6 text-center transform hover:scale-105 transition duration-300">
              <div className="text-4xl font-black text-blue-600 dark:text-blue-400 mb-2">10+</div>
              <div className="text-gray-600 dark:text-gray-300 font-semibold">{t.stats.years}</div>
            </div>
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6 text-center transform hover:scale-105 transition duration-300">
              <div className="text-4xl font-black text-green-600 dark:text-green-400 mb-2">6+</div>
              <div className="text-gray-600 dark:text-gray-300 font-semibold">{t.stats.projects}</div>
            </div>
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6 text-center transform hover:scale-105 transition duration-300">
              <div className="text-4xl font-black text-purple-600 dark:text-purple-400 mb-2">540+</div>
              <div className="text-gray-600 dark:text-gray-300 font-semibold">{t.stats.acres}</div>
            </div>
          </div>

          {/* GRID SECTIONS */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            
            {/* SKILLS & EDUCATION */}
            <section className={`bg-white dark:bg-slate-800 rounded-3xl shadow-xl p-8 border border-gray-100 dark:border-slate-700 hover:shadow-2xl transition-all duration-500 ${isArabic ? 'text-right' : 'text-left'}`}>
              <div className={`flex items-center gap-3 mb-8 ${isArabic ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-700 dark:from-blue-600 dark:to-blue-800 rounded-xl flex items-center justify-center">
                  <span className="text-white text-2xl">🎯</span>
                </div>
                <h2 className="text-3xl font-black text-gray-900 dark:text-white">
                  {t.skills.title}
                </h2>
              </div>
              
              <div className="space-y-6">
                <div className={`bg-gradient-to-r from-blue-50 to-transparent dark:from-blue-950 dark:to-transparent p-4 rounded-xl ${isArabic ? 'border-r-4' : 'border-l-4'} border-blue-600 dark:border-blue-400`}>
                  <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-1">{t.skills.surveying}</h3>
                  <p className="text-gray-600 dark:text-gray-300">{t.skills.surveyingDesc}</p>
                </div>
                <div className={`bg-gradient-to-r from-green-50 to-transparent dark:from-green-950 dark:to-transparent p-4 rounded-xl ${isArabic ? 'border-r-4' : 'border-l-4'} border-green-600 dark:border-green-400`}>
                  <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-1">{t.skills.software}</h3>
                  <p className="text-gray-600 dark:text-gray-300">{t.skills.softwareDesc}</p>
                </div>
                <div className={`bg-gradient-to-r from-purple-50 to-transparent dark:from-purple-950 dark:to-transparent p-4 rounded-xl ${isArabic ? 'border-r-4' : 'border-l-4'} border-purple-600 dark:border-purple-400`}>
                  <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-1">{t.skills.deliverables}</h3>
                  <p className="text-gray-600 dark:text-gray-300">{t.skills.deliverablesDesc}</p>
                </div>

                <div className="h-px bg-gradient-to-r from-transparent via-gray-300 dark:via-gray-600 to-transparent my-8"></div>
                
                <div className={`bg-gradient-to-r from-indigo-50 to-transparent dark:from-indigo-950 dark:to-transparent p-4 rounded-xl ${isArabic ? 'border-r-4' : 'border-l-4'} border-indigo-600 dark:border-indigo-400`}>
                  <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-1">{t.skills.education}</h3>
                  <p className="text-gray-600 dark:text-gray-300">{t.skills.educationDesc}</p>
                </div>
              </div>
            </section>

            {/* EXPERIENCE */}
            <section className={`bg-white dark:bg-slate-800 rounded-3xl shadow-xl p-8 border border-gray-100 dark:border-slate-700 hover:shadow-2xl transition-all duration-500 ${isArabic ? 'text-right' : 'text-left'}`}>
              <div className={`flex items-center gap-3 mb-8 ${isArabic ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-700 dark:from-green-600 dark:to-green-800 rounded-xl flex items-center justify-center">
                  <span className="text-white text-2xl">💼</span>
                </div>
                <h2 className="text-3xl font-black text-gray-900 dark:text-white">
                  {t.experience.title}
                </h2>
              </div>
              
              <div className="bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-950 dark:to-blue-950 rounded-2xl p-6 mb-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                  {t.experience.company}
                </h3>
                <div className="inline-block bg-green-600 dark:bg-green-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                  {t.experience.position}
                </div>
              </div>

              <div className="space-y-4">
                {t.experience.projects.map((project: any, idx: number) => (
                  <div key={idx} className={`flex gap-3 items-start group ${isArabic ? 'flex-row-reverse' : 'flex-row'}`}>
                    <div className="w-2 h-2 bg-green-600 dark:bg-green-400 rounded-full mt-2 group-hover:scale-150 transition duration-300"></div>
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-900 dark:text-white group-hover:text-green-600 dark:group-hover:text-green-400 transition duration-300">
                        {project.title}
                      </h4>
                      <p className="text-gray-600 dark:text-gray-300 text-sm">{project.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* LANGUAGES */}
          <section className={`bg-gradient-to-r from-purple-600 to-indigo-600 dark:from-purple-700 dark:to-indigo-700 rounded-3xl shadow-2xl p-8 text-white transition-all duration-500 ${isArabic ? 'text-right' : 'text-left'}`}>
            <div className={`flex items-center gap-3 mb-8 ${isArabic ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-xl flex items-center justify-center">
                <span className="text-2xl">🌍</span>
              </div>
              <h2 className="text-3xl font-black">{t.languages.title}</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-opacity-10 backdrop-blur-lg rounded-2xl p-6 border border-white border-opacity-20 hover:bg-opacity-20 transition duration-300">
                <h3 className="font-bold text-xl mb-2">{t.languages.arabic}</h3>
                <p className="text-purple-100 dark:text-purple-200">{t.languages.arabicLevel}</p>
              </div>
              <div className="bg-opacity-10 backdrop-blur-lg rounded-2xl p-6 border border-white border-opacity-20 hover:bg-opacity-20 transition duration-300">
                <h3 className="font-bold text-xl mb-2">{t.languages.english}</h3>
                <p className="text-purple-100 dark:text-purple-200">{t.languages.englishLevel}</p>
              </div>
            </div>
          </section>

        </div>
      </main>
    </>
  );
}