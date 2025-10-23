import FAQSection from '@/components/FAQSection';
import { getTranslations } from 'next-intl/server';

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale });

  return (
    <>
      <section id="contact" className="py-12 sm:py-20 bg-gray-50">
        <div className="container max-w-3xl mx-auto px-6 md:px-8">
          {/* Page Heading */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-emerald-800">
            {t('contact_title')}
          </h1>
          <p className="text-gray-700 mb-10 text-base sm:text-lg">{t('contact_intro')}</p>

          {/* Contact Info */}
          <div className="bg-white rounded-2xl shadow-md p-6 md:p-8 mb-10 border border-[#e5eee9]">
            <h2 className="text-2xl font-semibold mb-3 text-emerald-800">{t('contact_info_title')}</h2>
            <p className="text-gray-700">{t('contact_info')}</p>
            <div className="mt-4 space-y-2 text-gray-700">
              <p className="flex items-center gap-2">📍 <span>{t('contact_address')}</span></p>
              <p className="flex items-center gap-2">📞 <span>+91 98765 43210</span></p>
              <p className="flex items-center gap-2">✉️ <span>info@dimahandle.com</span></p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-2xl shadow-md p-6 md:p-8 border border-[#e5eee9]">
            <h2 className="text-2xl font-semibold mb-6 text-emerald-800">{t('contact_form_title')}</h2>
            <form className="grid gap-4">
              <input
                type="text"
                placeholder={t('contact_name')}
                className="w-full p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-300 transition"
              />
              <input
                type="email"
                placeholder={t('contact_email')}
                className="w-full p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-300 transition"
              />
              <textarea
                placeholder={t('contact_message')}
                rows={5}
                className="w-full p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-300 transition resize-none"
              ></textarea>

              {/* Polished Button */}
              <button
                type="submit"
                className="bg-[#9ED265] text-white font-semibold px-6 py-3 rounded-xl shadow-md hover:shadow-lg hover:scale-105 transform transition-all duration-300"
              >
                {t('contact_send_button')}
              </button>
            </form>
          </div>
          <div className="mt-10">

          {/* FAQ Section */}
          <FAQSection />
          </div>
        </div>
      </section>


    </>
  );
}
