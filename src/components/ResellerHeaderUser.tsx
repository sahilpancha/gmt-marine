"use client";

import React, { useEffect, useState } from 'react';
import { Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, User } from '@heroui/react';
import { useParams } from 'next/navigation';
import { useRouter } from 'next13-progressbar';
import authService from '@/services/auth-service';
import { adminLogout } from '@/store/slices/authSlice';
import { useDispatch, useSelector } from 'react-redux';

export default function ResellerHeaderUser() {
  const avatar = 'https://i.pravatar.cc/150?u=a042581f4e29026024d';

  const dispatch = useDispatch();
  const router = useRouter();
  const params = useParams();
  const locale = (params && (params as any).locale) || (typeof window !== 'undefined' ? window.location.pathname.split('/')[1] : 'en');

  const userData = useSelector((state: any) => state?.UserData);

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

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
          description={mounted ? `@${(userData?.first_name || '').toLowerCase()} ${(userData?.last_name || '').toLowerCase()}` : ''}
          name={mounted ? `${(userData?.first_name || '')} ${(userData?.last_name || '')}` : ''}
        />
      </DropdownTrigger>
      <DropdownMenu aria-label="User Actions" variant="flat">
        <DropdownItem key="profile">My Profile</DropdownItem>
        <DropdownItem key="changePassword">Change Password</DropdownItem>
        <DropdownItem key="logout" color="danger" onClick={handleLogoutClick}>Log Out</DropdownItem>
      </DropdownMenu>
    </Dropdown>
  );
}
