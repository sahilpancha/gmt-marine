import React from 'react'
import Link from 'next/link'
import { getTranslations } from 'next-intl/server';

type Props = {
  params: { locale: string }
}

const OrderConfirmed = async ({ params }: Props) => {
  const locale = params?.locale || 'en'
  const t = await getTranslations({ locale });

  const createNewUrl = `/${locale}/reseller/product`
  const viewOrderUrl = `/${locale}/reseller/orders`

  return (
    <div className="min-h-[60vh] flex items-center justify-center py-12 px-4">
      <div className="bg-white dark:bg-gray-900 shadow-md rounded-lg p-8 max-w-lg w-full text-center">
        <div className="mx-auto w-35 h-35 flex items-center justify-center mb-6">
          <img className='m-auto' src="/success.gif" width={300} />
        </div>

        <h1 className="text-2xl font-semibold mt-6">{t('order_confirmed')}</h1>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
          {t('order_confirmed_subtitle_1')}
        </p>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link href={createNewUrl} className="inline-flex items-center justify-center px-5 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">
            {t('create_new_order')}
          </Link>

          <Link href={viewOrderUrl} className="inline-flex items-center justify-center px-5 py-2 border border-gray-300 rounded-md hover:bg-gray-50">
            {t('view_order')}
          </Link>
        </div>

        <p className="mt-4 text-xs text-gray-400">{t('order_confirmed_subtitle_2')}</p>
      </div>
    </div>
  )
}

export default OrderConfirmed