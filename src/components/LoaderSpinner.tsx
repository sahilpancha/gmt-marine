"use client";
import { Spinner } from "@heroui/react";

const LoaderSpinner = () => {
  return (
    <div className="flex flex-col items-center justify-center py-10">
      <Spinner size="lg" color="primary" />
      {/* <p className="mt-3 text-base text-gray-600">Loading...</p> */}
    </div>
  );
};

export default LoaderSpinner;
