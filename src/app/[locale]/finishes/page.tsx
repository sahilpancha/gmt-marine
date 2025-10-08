import { getTranslations } from 'next-intl/server';

export default async function FinishesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale });

  return (
    <section id="finishes" className="py-10">
      <div className="container">
        <h1 className="text-4xl font-bold mb-4">{t('finishes_title')}</h1>
        <p className="text-text-secondary mb-10">{t('finishes_intro')}</p>

        {/* Finishes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="border border-[#e5eee9] bg-white rounded-[16px] p-5">
            <h2 className="text-2xl font-semibold mb-2">{t('finishes_matt_black')}</h2>
            <p className="text-text-secondary">{t('finishes_matt_black_desc')}</p>
          </div>

          <div className="border border-[#e5eee9] bg-white rounded-[16px] p-5">
            <h2 className="text-2xl font-semibold mb-2">{t('finishes_brushed_nickel')}</h2>
            <p className="text-text-secondary">{t('finishes_brushed_nickel_desc')}</p>
          </div>

          <div className="border border-[#e5eee9] bg-white rounded-[16px] p-5">
            <h2 className="text-2xl font-semibold mb-2">{t('finishes_chrome')}</h2>
            <p className="text-text-secondary">{t('finishes_chrome_desc')}</p>
          </div>

          <div className="border border-[#e5eee9] bg-white rounded-[16px] p-5">
            <h2 className="text-2xl font-semibold mb-2">{t('finishes_gold')}</h2>
            <p className="text-text-secondary">{t('finishes_gold_desc')}</p>
          </div>

          <div className="border border-[#e5eee9] bg-white rounded-[16px] p-5">
            <h2 className="text-2xl font-semibold mb-2">{t('finishes_bronze')}</h2>
            <p className="text-text-secondary">{t('finishes_bronze_desc')}</p>
          </div>

          <div className="border border-[#e5eee9] bg-white rounded-[16px] p-5">
            <h2 className="text-2xl font-semibold mb-2">{t('finishes_custom')}</h2>
            <p className="text-text-secondary">{t('finishes_custom_desc')}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
