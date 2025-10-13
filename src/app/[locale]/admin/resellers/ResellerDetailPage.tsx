'use client';

import { Card, CardBody, ModalBody } from "@heroui/react";
import { useTranslations } from 'next-intl';
import React from "react";

interface ResellerDetailPageProps {
    reseller?: any;
}

const ResellerDetailPage: React.FC<ResellerDetailPageProps> = ({ reseller }) => {
    const t = useTranslations();
    return (
        <ModalBody className="pb-6">
            <Card className="shadow-[0px_0px_20px_0px_#e3facc]">
                <CardBody className="p-4">
                    <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div className="space-y-1">
                            <label className="text-md font-medium text-gray-600">{t('first_name')}</label>
                            <p className="text-gray-900">{reseller?.first_name || 'N/A'}</p>
                        </div>
                        <div className="space-y-1">
                            <label className="text-md font-medium text-gray-600">{t('last_name')}</label>
                            <p className="text-gray-900">{reseller?.last_name || 'N/A'}</p>
                        </div>
                        {reseller?.email &&
                            <div className="space-y-1">
                                <label className="text-md font-medium text-gray-600">{t('email')}</label>
                                <p className="text-gray-900 break-all">{reseller?.email || 'N/A'}</p>
                            </div>
                        }
                        {reseller?.phone_number &&
                            <div className="space-y-1">
                                <label className="text-md font-medium text-gray-600">{t('phone')}</label>
                                <p className="text-gray-900 break-all">{reseller?.phone_number || 'N/A'}</p>
                            </div>
                        }
                        <div className="space-y-1">
                            <label className="text-md font-medium text-gray-600">{t('form_address1_label')}</label>
                            <p className="text-gray-900">{reseller?.address_line1 || 'N/A'}</p>
                        </div>
                        <div className="space-y-1">
                            <label className="text-md font-medium text-gray-600">{t('form_address2_label')}</label>
                            <p className="text-gray-900">{reseller?.address_line2 || 'N/A'}</p>
                        </div>

                        <div className="space-y-1">
                            <label className="text-md font-medium text-gray-600">{t('form_province_label')}</label>
                            <p className="text-gray-900">{reseller?.province || 'N/A'}</p>
                        </div>
                        <div className="space-y-1">
                            <label className="text-md font-medium text-gray-600">{t('form_city_label')}</label>
                            <p className="text-gray-900">{reseller?.city || 'N/A'}</p>
                        </div>

                        <div className="space-y-1">
                            <label className="text-md font-medium text-gray-600">{t('form_country_label')}</label>
                            <p className="text-gray-900">{reseller?.country || 'N/A'}</p>
                        </div>
                        <div className="space-y-1">
                            <label className="text-md font-medium text-gray-600">{t('form_zip_label')}</label>
                            <p className="text-gray-900">{reseller?.zip_code || 'N/A'}</p>
                        </div>
                    </div>
                </CardBody>
            </Card>
        </ModalBody>
    );
};

export default ResellerDetailPage;