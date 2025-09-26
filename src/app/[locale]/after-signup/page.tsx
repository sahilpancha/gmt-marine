'use client';

import { Button } from '@heroui/react'
import Link from 'next/link'
import { useParams } from 'next/navigation';
import React from 'react'

export default function Page() {
  const params = useParams();
  const locale = (params && (params as any).locale) || (typeof window !== 'undefined' ? window.location.pathname.split('/')[1] : 'en');
  return (
    <div className="h-screen flex items-center justify-center py-16 px-4">
      <div className="max-w-3xl w-full bg-white rounded-2xl shadow-md p-8 sm:p-12 text-center">
        <div className="mx-auto w-35 h-35 flex items-center justify-center mb-6">
          <img className='m-auto' src="/success.gif" width={300} />
        </div>

        <h1 className="text-2xl sm:text-3xl font-semibold mb-2">Signup successful</h1>
        <p className="text-sm sm:text-base text-gray-600 mb-6">
          Thanks for signing up as a reseller. We've received your request and our admin team will
          contact you shortly to verify and activate your account.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-6">
          <Button as={Link}
            href={`/${locale}`}
            variant="bordered"
            className="border border-primary"
          >
            Back to Home
          </Button>
          <Button as={Link}
            href={`/${locale}/became-a-partner/login`}
            variant="solid"
            className="bg-gradient-primary"
          >
            Go to Login
          </Button>
        </div>

        <div className="text-sm text-gray-500">
          <p className="mb-1">What happens next?</p>
          <ol className="list-decimal list-inside text-left max-w-xl mx-auto space-y-1">
            <li>Our admin will review your information and reach out if anything is missing.</li>
            <li>Once approved your reseller account will be activated and you'll be able to place orders.</li>
            <li>If you need support, contact us at <span className="font-medium">support@dima.example</span>.</li>
          </ol>
        </div>
      </div>
    </div>
  )
}