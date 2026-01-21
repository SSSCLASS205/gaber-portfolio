"use client";

import content from '../../contactUsData';

export default function ContactClient({ lang }: { lang: string }) {
  const isArabic = lang === "ar";
  const t = isArabic ? content.ar.contact : content.en.contact;

  const contactMethods = [
    {
      icon: (
        <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 20 20">
          <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
          <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
        </svg>
      ),
      title: t.emailTitle,
      subtitle: t.emailSubtitle,
      contact: "gaber.said.surveyor@gmail.com",
      link: "mailto:gaber.said.surveyor@gmail.com",
      color: "from-red-500 to-red-600"
    },
    {
      icon: (
        <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.272-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-5.031 1.378c-3.055 2.116-4.687 5.757-3.652 9.052 1.035 3.295 4.038 5.62 7.614 5.62h.004c3.575 0 6.578-2.325 7.614-5.62 1.035-3.295-.597-6.936-3.652-9.052a9.87 9.87 0 00-5.031-1.378" />
        </svg>
      ),
      title: t.whatsappTitle,
      subtitle: t.whatsappSubtitle,
      contact: "+966 534 856 694",
      link: "https://wa.me/966534856694",
      color: "from-green-500 to-green-600"
    }
  ];

  return (
    <main className={`min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 transition-all duration-500 ${isArabic ? 'text-right' : 'text-left'}`}>
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-600 mb-4">
            {t.title}
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            {t.description}
          </p>
        </div>

        {/* Contact Cards Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {contactMethods.map((method, idx) => (
            <a key={idx} href={method.link} target="_blank" rel="noopener noreferrer" className="group">
              <div className="h-full bg-gradient-to-br from-blue-900/40 to-blue-800/20 rounded-2xl border border-blue-500/30 p-8 hover:border-blue-400/60 transition-all duration-300 backdrop-blur-sm hover:shadow-xl hover:shadow-blue-500/20 transform hover:scale-105">
                <div className={`p-4 bg-gradient-to-br ${method.color} rounded-xl mb-6 w-fit ${isArabic ? 'mr-0' : 'ml-0'}`}>
                  <div className="text-white">{method.icon}</div>
                </div>

                <h2 className="text-3xl font-bold text-blue-300 mb-2">{method.title}</h2>
                <p className="text-slate-400 mb-4">{method.subtitle}</p>

                <div className={`flex items-center gap-3 ${isArabic ? 'flex-row-reverse' : ''}`}>
                  <p className="text-lg font-semibold text-cyan-300 break-all" dir="ltr">{method.contact}</p>
                  <svg className={`w-5 h-5 text-cyan-400 group-hover:translate-x-1 transition-transform ${isArabic ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Why Contact Us Section */}
        <div className="bg-gradient-to-br from-emerald-900/40 to-emerald-800/20 rounded-2xl border border-emerald-500/30 p-8 backdrop-blur-sm">
          <h3 className="text-2xl font-bold text-emerald-300 mb-6">
            {t.whyTitle}
          </h3>
          <ul className="space-y-4 text-slate-300">
            {t.reasons.map((reason, i) => (
              <li key={i} className={`flex items-start gap-3 ${isArabic ? 'flex-row-reverse text-right' : ''}`}>
                <svg className="w-6 h-6 text-emerald-400 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="flex-1">{reason}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}