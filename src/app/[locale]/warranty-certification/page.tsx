import { getTranslations } from 'next-intl/server';

export default async function WarrantyCertificationsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale });

  return (
    <section id="warranty-certifications" className="py-10">
      <div className="container">
        <h1 className="text-4xl font-bold mb-4">{t('wc_title')}</h1>
        <p className="text-text-secondary mb-10">{t('wc_intro')}</p>

        {/* Warranty Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
          <div className="border border-[#e5eee9] bg-white rounded-[16px] p-5">
            <h2 className="text-2xl font-semibold mb-3">{t('wc_warranty_title')}</h2>
            <p className="text-text-secondary mb-3">{t('wc_warranty_desc')}</p>
            <ul className="ml-6 list-disc text-text-secondary">
              <li>{t('wc_warranty_point1')}</li>
              <li>{t('wc_warranty_point2')}</li>
              <li>{t('wc_warranty_point3')}</li>
            </ul>
          </div>

          <div className="border border-[#e5eee9] bg-white rounded-[16px] p-5">
            <h2 className="text-2xl font-semibold mb-3">{t('wc_structural_title')}</h2>
            <p className="text-text-secondary mb-3">{t('wc_structural_desc')}</p>
            <ul className="ml-6 list-disc text-text-secondary">
              <li>{t('wc_structural_point1')}</li>
              <li>{t('wc_structural_point2')}</li>
              <li>{t('wc_structural_point3')}</li>
            </ul>
          </div>
        </div>

        {/* Certifications Section */}
        <h2 className="text-3xl font-bold mb-4">{t('wc_certifications_title')}</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="border border-[#e5eee9] bg-white rounded-[16px] p-5">
            <h3 className="text-xl font-semibold mb-3">{t('wc_iso_title')}</h3>
            <p className="text-text-secondary mb-3">{t('wc_iso_desc')}</p>
            <ul className="ml-6 list-disc text-text-secondary">
              <li>{t('wc_iso_point1')}</li>
              <li>{t('wc_iso_point2')}</li>
              <li>{t('wc_iso_point3')}</li>
            </ul>
          </div>

          <div className="border border-[#e5eee9] bg-white rounded-[16px] p-5">
            <h3 className="text-xl font-semibold mb-3">{t('wc_environment_title')}</h3>
            <p className="text-text-secondary mb-3">{t('wc_environment_desc')}</p>
            <ul className="ml-6 list-disc text-text-secondary">
              <li>{t('wc_environment_point1')}</li>
              <li>{t('wc_environment_point2')}</li>
              <li>{t('wc_environment_point3')}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
