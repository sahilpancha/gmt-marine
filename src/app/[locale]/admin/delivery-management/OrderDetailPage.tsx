import { Card, CardBody, ModalBody } from '@heroui/react';
import React from 'react';
import { IOrderTableRow } from './page';
import { useTranslations } from 'next-intl';

interface OrderDetailPageProps {
    order: IOrderTableRow | null;
}

const OrderDetailPage: React.FC<OrderDetailPageProps> = ({ order }) => {
    const t = useTranslations();
    const user = order?.user;

    return (
        <ModalBody className="pb-6">

            {/* ---------------------- USER DETAILS ---------------------- */}
            {user && (
                <Card className="mb-4 shadow-[0px_0px_15px_0px_#e3facc] border border-[#e3e7e4]">
                    <CardBody className="p-4 grid grid-cols-1 md:grid-cols-3 gap-4">

                        {/* Full Name */}
                        <div className="space-y-1">
                            <label className="text-sm font-medium text-gray-600">{t('customer_name')}</label>
                            <p className="text-gray-900">
                                {user.first_name} {user.last_name}
                            </p>
                        </div>

                        {/* Phone */}
                        <div className="space-y-1">
                            <label className="text-sm font-medium text-gray-600">{t('phone')}</label>
                            <p className="text-gray-900">
                                +{user.country_code} {user.phone_number}
                            </p>
                        </div>

                        {/* Email */}
                        <div className="space-y-1">
                            <label className="text-sm font-medium text-gray-600">{t('email')}</label>
                            <p className="text-gray-900 break-all">{user.email}</p>
                        </div>

                        {/* Country / Province */}
                        <div className="space-y-1">
                            <label className="text-sm font-medium text-gray-600">{t('location')}</label>
                            <p className="text-gray-900">
                                {user.city}, {user.province}, {user.country}
                            </p>
                        </div>

                        {/* FULL ADDRESS */}
                        <div className="md:col-span-1 space-y-1">
                            <label className="text-sm font-medium text-gray-600">Address</label>
                            <p className="text-gray-900 leading-6">
                                {user.address_line1}<br />
                                {user.address_line2 && <>{user.address_line2}<br /></>}
                            </p>
                        </div>

                        {/* Location */}
                        <div className="space-y-1">
                            <label className="text-sm font-medium text-gray-600">Zip Code</label>
                            <p className="text-gray-900">
                                {user.zip}
                            </p>
                        </div>

                    </CardBody>
                </Card>
            )}


            {/* ---------------------- ORDER ITEMS ---------------------- */}
            {order?.order_items?.map((ord, index) => (
                <Card key={index} className="mb-3 shadow-[0px_0px_20px_0px_#e3facc]">
                    <CardBody className="p-4 flex flex-row gap-3">

                        {/* IMAGE */}
                        <div className="w-28 h-28 flex-shrink-0">
                            <img
                                src={ord.primary_image ? process.env.NEXT_IMAGE_URL + ord.primary_image : ''}
                                alt={ord.product || 'Product Image'}
                                className="w-full h-full object-cover rounded"
                            />
                        </div>

                        {/* DETAILS */}
                        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 flex-1">
                            <div className="space-y-1">
                                <label className="text-sm font-medium text-gray-600">{t('sidebar_product')}</label>
                                <p className="text-gray-900">{ord.product || 'N/A'}</p>
                            </div>

                            <div className="space-y-1">
                                <label className="text-sm font-medium text-gray-600">{t('finish')}</label>
                                <p className="text-gray-900">{ord.finish || 'N/A'}</p>
                            </div>

                            <div className="space-y-1">
                                <label className="text-sm font-medium text-gray-600">{t('size')}</label>
                                <p className="text-gray-900 break-all">{ord.size || 'N/A'}</p>
                            </div>

                            <div className="space-y-1">
                                <label className="text-sm font-medium text-gray-600">{t('price_per_piece')}</label>
                                <p className="text-gray-900">${ord.price_per_piece || 'N/A'}</p>
                            </div>

                            <div className="space-y-1">
                                <label className="text-sm font-medium text-gray-600">{t('pieces_per_carton')}</label>
                                <p className="text-gray-900 break-all">{ord.pieces_per_box || 'N/A'}</p>
                            </div>

                            <div className="space-y-1">
                                <label className="text-sm font-medium text-gray-600">{t('carton_quantity')}</label>
                                <p className="text-gray-900">{ord.quantity || 'N/A'}</p>
                            </div>

                            <div className="space-y-1">
                                <label className="text-sm font-medium text-gray-600">{t('carton_price')}</label>
                                <p className="text-gray-900">${ord.box_price || 'N/A'}</p>
                            </div>

                            <div className="space-y-1">
                                <label className="text-sm font-medium text-gray-600">{t('total_cartons_price')}</label>
                                <p className="text-gray-900">${ord.total_boxes_price || 'N/A'}</p>
                            </div>
                        </div>
                    </CardBody>
                </Card>
            ))}

            {/* ---------------------- ORDER TOTAL SUMMARY ---------------------- */}
            <div className="mt-4 flex justify-end">
                <div className="space-y-2 mb-3 w-full md:w-1/2 lg:w-1/3">
                    <div className="flex justify-between items-center">
                        <div className="text-sm text-text-secondary">{t('subtotal')}</div>
                        <div className="font-medium">${Number(order?.sub_total)?.toFixed(2)}</div>
                    </div>

                    <div className="flex justify-between items-center">
                        <div className="text-sm text-text-secondary">{t('discount')}</div>
                        <div className="font-medium text-danger">-${Number(order?.discount)?.toFixed(2)}</div>
                    </div>

                    <div className="flex justify-between items-center border-t border-[#e5eee9] pt-2">
                        <div className="font-medium">{t('final_total')}</div>
                        <div className="font-medium">${Number(order?.total)?.toFixed(2)}</div>
                    </div>
                </div>
            </div>
        </ModalBody>
    );
};

export default OrderDetailPage;
