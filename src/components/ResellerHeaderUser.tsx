"use client";

import React from 'react';
import { Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, User } from '@heroui/react';
import { useParams } from 'next/navigation';
import { useRouter } from 'next13-progressbar';

type Props = {
  name?: string;
  username?: string;
  avatar?: string;
};

export default function ResellerHeaderUser({
  name = 'Tony Reichert',
  username = '@tonyreichert',
  avatar = 'https://i.pravatar.cc/150?u=a042581f4e29026024d',
}: Props) {

  const router = useRouter();
  const params = useParams() as { locale?: string };
  const locale = params?.locale ?? 'en';

  return (
    <Dropdown placement="bottom-start">
      <DropdownTrigger>
        <User
          as="button"
          avatarProps={{
            isBordered: true,
            src: avatar,
          }}
          className="transition-transform"
          description={username}
          name={name}
        />
      </DropdownTrigger>
      <DropdownMenu aria-label="User Actions" variant="flat">
        <DropdownItem key="settings">My Profile</DropdownItem>
        <DropdownItem key="logout" color="danger" onClick={() => router.push(`/${locale}`)}>Log Out</DropdownItem>
      </DropdownMenu>
    </Dropdown>
  );
}
