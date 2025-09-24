"use client";

import React from 'react';
import { Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, User } from '@heroui/react';
import { useParams } from 'next/navigation';
import { useRouter } from 'next13-progressbar';
import authService from '@/services/auth-service';
import { adminLogout } from '@/store/slices/authSlice';
import { useDispatch } from 'react-redux';
import store from '@/store/store';

export default function ResellerHeaderUser() {
  const avatar = 'https://i.pravatar.cc/150?u=a042581f4e29026024d';

  const dispatch = useDispatch();
  const router = useRouter();
  const params = useParams() as { locale?: string };
  const locale = params?.locale ?? 'en';

  const state = store?.getState();

  const handleLogoutClick = async () => {
    await authService
      .logout()
      .then(async () => {
        dispatch(adminLogout());
        router.push(`/${locale}`);
      });
  };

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
          description={'@' + state?.UserData?.first_name.toLowerCase() + "" + state?.UserData?.last_name.toLowerCase()}
          name={state?.UserData?.first_name + " " + state?.UserData?.last_name}
        />
      </DropdownTrigger>
      <DropdownMenu aria-label="User Actions" variant="flat">
        <DropdownItem key="settings">My Profile</DropdownItem>
        <DropdownItem key="logout" color="danger" onClick={handleLogoutClick}>Log Out</DropdownItem>
      </DropdownMenu>
    </Dropdown>
  );
}
