'use client'
import React from 'react';
import { Button, ModalBody, ModalFooter } from '@heroui/react';
import Image from 'next/image';

interface ConfirmDialogProps {
    title: string;
    message: string;
    confirmLabel?: string;
    cancelLabel?: string;
    onConfirm: () => void;
    onCancel: () => void;
    icon?: string; // optional custom icon path
    variant?: 'danger' | 'warning' | 'primary';
}

const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
    title,
    message,
    confirmLabel = "Confirm",
    cancelLabel = "Cancel",
    onConfirm,
    onCancel,
    icon,
    variant = "danger"
}) => {
    const variantStyles = {
        danger: {
            gradient: 'from-[#ff6b6b] to-[#d32f2f]',
            icon: "/delete-icon.svg",
        },
        warning: {
            gradient: 'from-[#f7b733] to-[#fc4a1a]',
            icon: '/warning-icon.svg',
        },
        primary: {
            gradient: 'from-[#5b83da] to-[#2b56b6]',
            icon: '/lock-icon.svg',
        },
    };
    return (
        <>
            <ModalBody className="text-center flex flex-col items-center justify-center  px-6 sm:px-10">
                <div className="flex flex-col items-center gap-4 sm:gap-6 w-full max-w-sm sm:max-w-md">

                    {/* Icon Bubble */}
                    <div
                        className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-r ${variantStyles[variant].gradient
                            } flex items-center justify-center shadow-lg mb-2`}
                    >

                        <Image
                            src={icon || variantStyles[variant].icon}
                            alt="Dialog Icon"
                            width={36}
                            height={36}
                            className="text-white"
                            unoptimized
                        />
                    </div>


                    {/* Title */}
                    <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900">
                        {title}
                    </h2>

                    {/* Message */}
                    <p className="text-gray-600 max-w-md text-sm sm:text-base leading-relaxed">
                        {message}
                    </p>
                </div>
            </ModalBody>

            <ModalFooter className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-5 pb-8 sm:pb-10 px-4">

                {/* Cancel Button */}
                <Button
                    onClick={onCancel}
                    className="cursor-pointer w-full sm:w-auto px-6 py-2.5 bg-gray-300 text-gray-800 text-base font-semibold rounded-full transition-all duration-300 hover:bg-gray-400"
                >
                    {cancelLabel}
                </Button>

                {/* Confirm Button */}
                <Button
                    onClick={onConfirm}
                    className={`
    cursor-pointer w-full sm:w-auto px-6 py-2.5 text-white text-base font-semibold rounded-full relative overflow-hidden transition-all duration-500 ease-out
    before:content-[''] before:absolute before:top-0 before:left-0 before:bottom-0 before:w-0 before:transition-all before:duration-500 before:ease-out hover:before:w-full

    ${variant === 'danger' ? 'bg-red-600 before:bg-red-800' : ''}
    ${variant === 'warning' ? 'bg-orange-500 before:bg-orange-700' : ''}
    ${variant === 'primary' || !variant ? 'bg-[#2b56b6] before:bg-[#1d3f80]' : ''}
  `}
                >
                    <span className="relative z-10">{confirmLabel}</span>
                </Button>

            </ModalFooter>
        </>
    );
};

export default ConfirmDialog;
