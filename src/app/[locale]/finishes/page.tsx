'use client';
import Image from 'next/image';
import { useState } from 'react';
import { useRouter } from 'next13-progressbar';
import { pulls } from '@/utils/constant';

export default function FinishesPage() {



  return (
    <section id="pulls" className="py-16 bg-[#f8f7f3]">
      <div className="container mx-auto px-6">
        <h1 className="text-4xl font-bold mb-8 text-center">{'Finishes '}</h1>

        {/* Pulls Grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          {pulls.map((pull) => (
            <PullCard key={pull.id} pull={pull} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PullCard({ pull }: { pull: any }) {
  const [hovered, setHovered] = useState(false);
  const router = useRouter();

  return (
    <div
      className="flex flex-col bg-[#f8f7f3] rounded-lg overflow-hidden hover:scale-[1.02] transition-transform duration-200 cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => router.push(`/en/finishes/${pull.id}`)}
    >
      {/* Image */}
      <div className="relative w-full aspect-[1/1] bg-white overflow-hidden">
        <Image
          src={hovered ? pull.secondaryImage : pull.primaryImage}
          alt={pull.name}
          fill
          className="object-cover w-full h-full transition-all duration-300 ease-in-out"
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
