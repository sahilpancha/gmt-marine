"use client";

import { Button } from '@heroui/react'
import React from 'react'

type ClientButtonProps = React.ComponentPropsWithoutRef<typeof Button> & {
  as?: React.ElementType;
};

const ClientButton: React.FC<ClientButtonProps> = ({ as, children, ...props }) => {
  return <Button as={as as any} {...props}>{children}</Button>;
};

export default ClientButton;