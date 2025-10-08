import { getTranslations } from 'next-intl/server';

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale });

  return (
    <section id="contact" className="py-12">
      <div className="container max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-4">{t('contact_title')}</h1>
        <p className="text-text-secondary mb-8">{t('contact_intro')}</p>

        {/* Contact Info */}
        <div className="bg-white rounded-[16px] shadow-sm p-6 mb-10 border border-[#e5eee9]">
          <h2 className="text-2xl font-semibold mb-3">{t('contact_info_title')}</h2>
          <p className="text-text-secondary">{t('contact_info')}</p>
          <div className="mt-4 space-y-2">
            <p>📍 {t('contact_address')}</p>
            <p>📞 +91 98765 43210</p>
            <p>✉️ info@dimahandle.com</p>
          </div>
        </div>

        {/* Simple Contact Form (UI only) */}
        <div className="bg-white rounded-[16px] shadow-sm p-6 border border-[#e5eee9]">
          <h2 className="text-2xl font-semibold mb-3">{t('contact_form_title')}</h2>
          <form className="space-y-4">
            <input
              type="text"
              placeholder={t('contact_name')}
              className="w-full p-3 border border-[#ccc] rounded-lg"
            />
            <input
              type="email"
              placeholder={t('contact_email')}
              className="w-full p-3 border border-[#ccc] rounded-lg"
            />
            <textarea
              placeholder={t('contact_message')}
              rows={4}
              className="w-full p-3 border border-[#ccc] rounded-lg"
            ></textarea>
            <button
              type="submit"
              className="bg-[#007AFF] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#005FCC] transition"
            >
              {t('contact_send_button')}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
