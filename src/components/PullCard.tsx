'use client';

import Image from 'next/image';
import { useState } from 'react';

export default function PullCard({ pull }: { pull: any }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="flex flex-col bg-[#f8f7f3] rounded-lg overflow-hidden hover:scale-[1.02] transition-transform duration-200 cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image */}
      <div className="bg-white">
        <Image
          src={
            isHovered && pull.secondaryImage
              ? `${process.env.NEXT_IMAGE_URL}${pull.secondaryImage}`
              : `${process.env.NEXT_IMAGE_URL}${pull.primaryImage}`
          }
          alt={pull.name}
          width={500}
          height={500}
          className="w-full h-auto object-cover transition-all duration-300"
        />
      </div>

      {/* Details */}
      <div className="bg-[#f8f7f3] text-center py-4">
        <h2 className="text-lg font-semibold">{pull.name}</h2>
        <div className="flex flex-col items-center mt-1">
          <span className="text-black text-sm">●</span>
          <span className="text-gray-700 text-sm mt-1">{pull.price}</span>
        </div>
      </div>
    </div>
  );
}
