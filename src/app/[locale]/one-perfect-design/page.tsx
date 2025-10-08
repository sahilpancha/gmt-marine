import { getTranslations } from 'next-intl/server';
import Image from 'next/image';

export default async function OnePerfectDesignPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale });

  return (
    <section id="one-perfect-design" className="py-10">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-4xl font-bold mb-4">{t('opd_title')}</h1>
            <p className="text-text-secondary mb-6">{t('opd_intro')}</p>

            <h2 className="text-2xl font-semibold mt-6 mb-2">{t('opd_design_title')}</h2>
            <p className="text-text-secondary mb-6">{t('opd_design')}</p>

            <h2 className="text-2xl font-semibold mt-6 mb-2">{t('opd_craft_title')}</h2>
            <p className="text-text-secondary">{t('opd_craft')}</p>
          </div>

          <div className="border border-[#e5eee9] bg-white rounded-[20px] overflow-hidden">
            <Image
              src="/hover_generate_product.jpeg"
              alt="One Perfect Design - Dima Handle"
              width={800}
              height={600}
              className="w-full h-[400px] object-cover rounded-[20px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
