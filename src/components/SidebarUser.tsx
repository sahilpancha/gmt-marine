"use client";

import React from 'react';
import { User } from '@heroui/react';

export default function SidebarUser({
  name = 'Neha Sharma',
  description = 'Bangalore, India',
  avatar = 'https://i.pravatar.cc/150?u=neha123',
}: { name?: string; description?: string; avatar?: string }) {
  return (
    <div className="flex items-center gap-4 mb-6">
      <div className="w-16 h-16 rounded-full overflow-hidden">
        <User as="div" avatarProps={{ src: avatar, isBordered: true }} name={name} description={description} />
      </div>
      <div>
        <div className="text-lg font-semibold">{name}</div>
        <div className="text-sm text-gray-500">{description}</div>
      </div>
    </div>
  );
}
