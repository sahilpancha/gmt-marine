'use client'
import { getTranslations } from 'next-intl/server';
import Image from 'next/image';
import { motion } from "framer-motion";
import { useTranslations } from 'next-intl';
import { useParams } from 'next/navigation';
import OnePerfectHandleProductSection from '@/components/OnePerfectHandleProductSection';

const sectionFade = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay },
  viewport: { once: true, amount: 0.2 },
});

// export default async function OnePerfectDesignPage({ params }: { params: Promise<{ locale: string }> }) {
export default function OnePerfectDesignPage() {
  // const { locale } = await params;
  // const t = await getTranslations({ locale });
  const t = useTranslations();
  const params = useParams();
  const locale = (params && (params as any).locale) || (typeof window !== 'undefined' ? window.location.pathname.split('/')[1] : 'en');


  return (
    <>
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          {/* Title Section - Full Width */}
          <motion.div {...sectionFade(0.08)} className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-emerald-800 mb-6">
              {t("vision_title")}
            </h2>

            {/* Intro Paragraph */}
            <p className="text-gray-700 leading-relaxed mb-4 sm:text-lg">
              {t("vision_intro")}
            </p>

            {/* Key Question */}
            <p className="text-gray-700 leading-relaxed mb-4 italic font-semibold text-lg sm:text-lg">
              {t("vision_question")}
            </p>

            {/* Paradigm Shift */}
            <p className="text-gray-700 leading-relaxed mb-4 sm:text-lg">
              {t("vision_paradigm")}
            </p>

            {/* Model Introduction */}
            <p className="text-gray-700 leading-relaxed mb-4 sm:text-lg">
              {t("vision_model_intro")}
            </p>

            {/* Technical Name Section */}
            <p className="text-gray-700 leading-relaxed mb-6 sm:text-lg">
              {t("vision_technical_name")}
            </p>
          </motion.div>

          {/* Grid Section - Image + Definitions */}
          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Left - Image */}
            <motion.div {...sectionFade(0.18)} className="flex justify-center">
              <Image
                src="/tbar_pull.png"
                alt="Stainless T bar pull - Dima Handle"
                width={300}
                height={300}
                className="h-auto rounded-2xl w-auto max-w-full max-h-[600px] mx-auto shadow-lg"
              />
            </motion.div>

            {/* Right - Design Philosophy & Definitions */}
            <motion.div {...sectionFade(0.16)} className="space-y-5">
              {/* Design Philosophy */}
              <div>
                <p className="text-gray-700 leading-relaxed mb-4 sm:text-lg">
                  {t("vision_design_philosophy")}
                </p>
              </div>

              {/* Dima Definition */}
              <div className="bg-emerald-100 border-l-4 border-emerald-700 p-5 rounded">
                <p className="text-gray-800 leading-relaxed mb-2 sm:text-lg">
                  <strong className="text-emerald-900 text-lg">{t("vision_dima_word")}</strong> — {t("vision_dima_meaning")}
                </p>
                <p className="text-gray-700 leading-relaxed text-sm sm:text-lg">
                  {t("vision_dima_description")}
                </p>
              </div>

              {/* Handle Definition */}
              <div className="bg-blue-50 border-l-4 border-blue-500 p-5 rounded">
                <p className="text-gray-800 leading-relaxed mb-2 sm:text-lg">
                  <strong className="text-blue-900 text-lg">{t("vision_handle_word")}</strong> — {t("vision_handle_meaning")}
                </p>
                <p className="text-gray-700 leading-relaxed text-sm sm:text-lg">
                  {t("vision_handle_description")}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <OnePerfectHandleProductSection />
      </section>
    </>
  );
}
