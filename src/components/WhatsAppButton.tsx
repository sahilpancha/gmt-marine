'use client';

import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { useSelector } from 'react-redux';

const WhatsAppButton = () => {
  const userData = useSelector((state: any) => state?.UserData);
  
  // const ignoreRoles = ['admin', 'agent', 'reseller'];
  // const isIgnore = ignoreRoles.includes(userData.role);
  // if(isIgnore) return null;     
  const phoneNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '+905456159697';
  const message = encodeURIComponent('Hi! I would like to know more about your services.');
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-transform transform hover:scale-110 z-50"
      aria-label="Chat on WhatsApp"
    >
      <FaWhatsapp size={28} />
    </a>
  );
};

export default WhatsAppButton;
