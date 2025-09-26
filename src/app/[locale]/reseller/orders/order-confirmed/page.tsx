import React from 'react'
import Link from 'next/link'

type Props = {
  params: { locale: string }
  searchParams?: { orderId?: string }
}

const OrderConfirmed = ({ params, searchParams }: Props) => {
  const locale = params?.locale || 'en'
  const orderId = searchParams?.orderId

  const createNewUrl = `/${locale}/reseller/product`
  const viewOrderUrl = orderId ? `/${locale}/reseller/orders/${orderId}` : `/${locale}/reseller/orders`

  return (
    <div className="min-h-[60vh] flex items-center justify-center py-12 px-4">
      <div className="bg-white dark:bg-gray-900 shadow-md rounded-lg p-8 max-w-lg w-full text-center">
        <div className="mx-auto w-20 h-20 flex items-center justify-center bg-green-100 rounded-full">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <h1 className="text-2xl font-semibold mt-6">Order Confirmed</h1>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
          Your order has been successfully created. You can create a new order or view the details of this one.
        </p>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link href={createNewUrl} className="inline-flex items-center justify-center px-5 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">
            Create New Order
          </Link>

          <Link href={viewOrderUrl} className="inline-flex items-center justify-center px-5 py-2 border border-gray-300 rounded-md hover:bg-gray-50">
            View Order
          </Link>
        </div>

        <p className="mt-4 text-xs text-gray-400">If you don't see your order yet, please refresh the orders list in a few moments.</p>
      </div>
    </div>
  )
}

export default OrderConfirmed