import { Card, CardBody, ModalBody } from '@heroui/react'
import React from 'react'
import { IOrderTableRow } from './page';
import { useTranslations } from 'next-intl';

interface OrderDetailPageProps {
    order: IOrderTableRow | null;
}

const OrderDetailPage: React.FC<OrderDetailPageProps> = ({ order }) => {
    const t = useTranslations();
    return (
        <ModalBody className='pb-6'>
            {order?.order_items?.map((ord, index) => (
                <Card key={index} className="mb-2 shadow-[0px_0px_20px_0px_#e3facc]">
                    <CardBody className="p-4 flex flex-row gap-2">
                        <div className="w-32 h-32 flex-shrink-0">
                            <img src={ord.primary_image ? (process.env.NEXT_IMAGE_URL + ord.primary_image) : ''} alt={ord.product || 'Product Image'} className="w-full h-full object-cover rounded" />
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-2">
                            <div className="space-y-1">
                                <label className="text-md font-medium text-gray-600">{t('sidebar_product')}</label>
                                <p className="text-gray-900">{ord.product || 'N/A'}</p>
                            </div>
                            <div className="space-y-1">
                                <label className="text-md font-medium text-gray-600">{t('finish')}</label>
                                <p className="text-gray-900">{ord?.finish || 'N/A'}</p>
                            </div>
                            <div className="space-y-1">
                                <label className="text-md font-medium text-gray-600">{t('size')}</label>
                                <p className="text-gray-900 break-all">{ord.size || 'N/A'}</p>
                            </div>
                            <div className="space-y-1">
                                <label className="text-md font-medium text-gray-600">{t('price_per_piece')}</label>
                                <p className="text-gray-900">${ord.price_per_piece || 'N/A'}</p>
                            </div>
                            <div className="space-y-1">
                                <label className="text-md font-medium text-gray-600">{t('pieces_per_carton')}</label>
                                <p className="text-gray-900 break-all">{ord.pieces_per_box || 'N/A'}</p>
                            </div>
                            <div className="space-y-1">
                                <label className="text-md font-medium text-gray-600">{t('carton_quantity')}</label>
                                <p className="text-gray-900">{ord.quantity || 'N/A'}</p>
                            </div>

                            <div className="space-y-1">
                                <label className="text-md font-medium text-gray-600">{t('carton_price')}</label>
                                <p className="text-gray-900">${ord.box_price || 'N/A'}</p>
                            </div>
                            <div className="space-y-1">
                                <label className="text-md font-medium text-gray-600">{t('total_cartons_price')}</label>
                                <p className="text-gray-900">${ord.total_boxes_price || 'N/A'}</p>
                            </div>
                             {/* <div className="space-y-1">
                                <label className="text-md font-medium text-gray-600">{t('subtotal')}</label>
                                <p className="text-gray-900">${Number(order?.sub_total)?.toFixed(2) || 'N/A'}</p>
                            </div>
                             <div className="space-y-1">
                                <label className="text-md font-medium text-gray-600">{t('discount')}</label>
                                <p className="text-gray-900">-${Number(order?.discount) || 'N/A'}</p>
                            </div>
                             <div className="space-y-1">
                                <label className="text-md font-medium text-gray-600">{t('final_total')}</label>
                                <p className="text-gray-900">${Number(order?.total) || 'N/A'}</p>
                            </div> */}
                        </div>
                    </CardBody>
                </Card>
            ))}
            <div className="mt-2 flex justify-end">
                <div className="space-y-2 mb-3">
                    <div className="flex justify-between items-center gap-5">
                        <div className="text-small text-text-secondary">{t('subtotal')}</div>
                        <div className="font-medium">${Number(order?.sub_total)?.toFixed(2)}</div>
                    </div>
                    <div className="flex justify-between items-center gap-5">
                        <div className="text-small text-text-secondary">{t('discount')}</div>
                        <div className="font-medium text-danger">-${Number(order?.discount)?.toFixed(2)}</div>
                    </div>
                    <div className="flex justify-between items-center gap-5 border-t-1 border-t-[#e5eee9] pt-2">
                        <div className="font-medium">{t('final_total')}</div>
                        <div className="font-medium">${Number(order?.total)?.toFixed(2)}</div>
                    </div>
                </div>
            </div>
        </ModalBody>
    )
}

export default OrderDetailPage