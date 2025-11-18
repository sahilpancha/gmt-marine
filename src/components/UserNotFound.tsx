'use client'
import React from 'react';
import { Button, ModalBody, ModalFooter } from '@heroui/react';
import { useRouter } from 'next13-progressbar';
import Image from 'next/image';
import { useParams } from 'next/navigation';

const UserNotFound: React.FC<{ from?: string }> = ({ from = '/' }) => {
  const router = useRouter();
  const params = useParams();
  const locale =
    (params && (params as any).locale) ||
    (typeof window !== "undefined"
      ? window.location.pathname.split("/")[1]
      : "en");

  // Dynamic heading and message based on "from"
  const heading =
    from === 'login'
      ? 'Account Not Found'
      : 'Authentication Required';

  const message =
    from === 'login'
      ? "We couldn’t find an account with the entered credentials. Please check your details or create a new account to continue."
      : "Please login or sign up to continue with your next step.";

  return (
    <>
      <ModalBody className="text-center flex flex-col items-center justify-center  px-6 sm:px-10">
        <div className="flex flex-col items-center gap-4 sm:gap-6 w-full max-w-sm sm:max-w-md">
          {/* Icon */}
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full  bg-[#94CB56] flex items-center justify-center shadow-lg mb-2">
            <Image
              src="/lock-icon.svg"
              alt="Authentication Error"
              width={36}
              height={36}
              className="text-white"
            />
          </div>

          {/* Heading */}
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900">
            {heading}
          </h2>

          {/* Description */}
          <p className="text-gray-600 max-w-md text-sm sm:text-base leading-relaxed">
            {message}
          </p>
        </div>
      </ModalBody>

      <ModalFooter className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-5 pb-8 sm:pb-10 px-4">
        {/* Conditionally show Login button */}
        {from !== 'login' && (
          <Button
            onClick={() => router.push(`/${locale}/became-a-partner/login`)}
            className="cursor-pointer w-full sm:w-auto px-6 py-2.5 bg-[#94CB56] text-white text-base font-semibold rounded-full relative overflow-hidden transition-all duration-500 ease-out
            before:content-[''] before:absolute before:top-0 before:left-0 before:bottom-0 before:w-0 before:bg-[#1d3f80] before:transition-all before:duration-500 before:ease-out hover:before:w-full"
          >
            <span className="relative z-10">Login As Partner</span>
          </Button>
        )}

        {/* Sign Up Button */}
        <Button
          onClick={() => router.push(`/${locale}/became-a-partner/signup`)}
          className="cursor-pointer w-full sm:w-auto px-6 py-2.5 bg-[#f44336] text-white text-base font-semibold rounded-full relative overflow-hidden transition-all duration-500 ease-out
          before:content-[''] before:absolute before:top-0 before:left-0 before:bottom-0 before:w-0 before:bg-[#d32f2f] before:transition-all before:duration-500 before:ease-out hover:before:w-full"
        >
          <span className="relative z-10">
            Become A Partner
          </span>
        </Button>
      </ModalFooter>
    </>
  );
};

export default UserNotFound;
