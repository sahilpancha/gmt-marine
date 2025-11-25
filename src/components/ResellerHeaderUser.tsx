"use client";

import React, { useEffect, useState } from 'react';
import { Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, User } from '@heroui/react';
import { useParams } from 'next/navigation';
import { useRouter } from 'next13-progressbar';
import authService from '@/services/auth-service';
import { adminLogout } from '@/store/slices/authSlice';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslations } from 'next-intl';
import CustomDialogue from './CustomDialogue';
import ChangePassword from './ChangePassword';
import UpdateProfileForm from './UpdateProfileForm';
import { UserIcon } from 'lucide-react';

export default function ResellerHeaderUser() {
  const avatar = 'https://i.pravatar.cc/150?u=a042581f4e29026024d';

  const dispatch = useDispatch();
  const router = useRouter();
  const params = useParams();
  const t = useTranslations();
  const locale = (params && (params as any).locale) || (typeof window !== 'undefined' ? window.location.pathname.split('/')[1] : 'en');

  const userData = useSelector((state: any) => state?.UserData);
  const [openChangePasswordDialog, setOpenChangePasswordDialog] = React.useState(false);
  const [openUpdateProfileDialog, setOpenUpdateProfileDialog] = React.useState(false);

  const handleDialogOpen = () => setOpenChangePasswordDialog(true);
  const handleDialogClose = () => setOpenChangePasswordDialog(false);
  const handleUpdateProfileDialogOpen = () => setOpenUpdateProfileDialog(true);
  const handleDashboardOpen = () => router.push(`/${locale}/reseller/dashboard`);
  const handleUpdateProfileDialogClose = () => setOpenUpdateProfileDialog(false);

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

  const safeT = (key: string, fallback: string) => {
    try {
      const res = t(key as any);
      return typeof res === 'string' && res ? res : fallback;
    } catch (e) {
      return fallback;
    }
  };

  const handleUpdateProfile = () => {
    handleUpdateProfileDialogClose();
  }

  return (
    <div key={'menu-user-dropdown'}>
      <Dropdown placement="bottom-start">
        <DropdownTrigger>
          <User
            as="button"
            // avatarProps={{
            //   isBordered: true,
            //   src: avatar,
            // }}
            avatarProps={{
              isBordered: true,
              color: "success",
              icon: <UserIcon className="w-6 h-6 text-green-100" />, // 👈 always show this icon
            }}
            className="transition-transform"
            description={mounted ? `@${(userData?.first_name || '').toLowerCase()} ${(userData?.last_name || '').toLowerCase()}` : ''}
            name={mounted ? `${(userData?.first_name || '')} ${(userData?.last_name || '')}` : ''}
          />
        </DropdownTrigger>
        <DropdownMenu aria-label="User Actions" variant="flat">
          <DropdownItem key="profile-1" onClick={handleUpdateProfileDialogOpen}>{safeT('my_profile', 'My Profile')}</DropdownItem>
          <DropdownItem key="profile-2" onClick={handleDashboardOpen}>{'Dashboard'}</DropdownItem>
          <DropdownItem key="changePassword" onClick={handleDialogOpen}>{safeT('change_password', 'Change Password')}</DropdownItem>
          <DropdownItem key="logout" color="danger" onClick={handleLogoutClick}>{safeT('logout', 'Log Out')}</DropdownItem>
        </DropdownMenu>
      </Dropdown>
      <CustomDialogue
        size='2xl'
        title={safeT('update_profile', 'Update Profile')}
        openDialog={openUpdateProfileDialog}
        handleDialogClose={handleUpdateProfileDialogClose}
        bodyContent={<UpdateProfileForm
          user={userData}
          handleDialogClose={handleUpdateProfileDialogClose}
          onSubmit={handleUpdateProfile}
        />}
      />
      <CustomDialogue
        size='md'
        title={safeT('change_password', 'Change Password')}
        openDialog={openChangePasswordDialog}
        handleDialogClose={handleDialogClose}
        bodyContent={<ChangePassword handleDialogClose={handleDialogClose} />}
      />
    </div>
  );
}
