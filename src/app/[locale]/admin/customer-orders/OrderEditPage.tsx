'use client';

import { PaymentStatus, ProviderOrderStatus } from '@/components/CustomTable';
import { CustomInput, CustomSelect } from '@/FormikFields';
import orderService from '@/services/order-service';
import { Button, Card, CardBody, ModalBody, ModalFooter } from '@heroui/react';
import { Field, Form, Formik } from 'formik';
import { useTranslations } from 'next-intl';
import React from 'react';
import { IOrderTableRow } from './page';
import { HttpStatusCode } from '@/utils/enums';
import toast from 'react-hot-toast';

interface OrderDetailPageProps {
    order: IOrderTableRow | null;
    handleDialogClose: () => void;
    refectch: () => void;
}

const OrderEditPage: React.FC<OrderDetailPageProps> = ({ order, handleDialogClose, refectch }) => {
    const t = useTranslations();

    const handleSubmit = async (values: any) => {
        const payload = {
            status: values?.status[0],
            payment_status: values?.payment_status[0],
            grace_period: values?.grace_period,
        }
        const response: any = await orderService.updateOrder(Number(order?.id), payload);
        if (response?.data.statusCode === HttpStatusCode.Success) {
            toast.success(response?.data?.message);
            refectch?.()
        }
    }

    const initialValues = {
        status: order?.status ? [order.status] : [],
        payment_status: order?.payment_status ? [order.payment_status] : [],
        grace_period: order?.grace_period ? order?.grace_period : ''
    }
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
                            <div className="space-y-1">
                                <label className="text-md font-medium text-gray-600">{t('subtotal')}</label>
                                <p className="text-gray-900">${Number(order?.sub_total)?.toFixed(2) || 'N/A'}</p>
                            </div>
                            <div className="space-y-1">
                                <label className="text-md font-medium text-gray-600">{t('discount')}</label>
                                <p className="text-gray-900">${Number(order?.discount) || 'N/A'}</p>
                            </div>
                            <div className="space-y-1">
                                <label className="text-md font-medium text-gray-600">{t('final_total')}</label>
                                <p className="text-gray-900">${Number(order?.total) || 'N/A'}</p>
                            </div>
                        </div>
                    </CardBody>
                </Card>
            ))}

            <Formik
                initialValues={initialValues}
                onSubmit={handleSubmit}
                enableReinitialize
            >
                {(props) => {
                    const { values, handleSubmit, setFieldValue } = props;
                    return (
                        <Form onSubmit={handleSubmit}>
                            <ModalBody >
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-3">

                                    <div>
                                        <Field
                                            name="status"
                                            label={t('status')}
                                            placeholder={t('select_status')}
                                            value={values?.status}
                                            options={Object.entries(ProviderOrderStatus).map(([type, value]) => ({
                                                title: t(`${value}`),
                                                value: value,
                                            }))}
                                            onChange={(value: string) => {
                                                return setFieldValue("status", value);
                                            }}
                                            component={CustomSelect}
                                        />
                                    </div>

                                    <div>
                                        <Field
                                            name="payment_status"
                                            label={t('payment_status')}
                                            placeholder={t('select_payment_status')}
                                            value={values?.payment_status}
                                            options={Object.entries(PaymentStatus).map(([type, value]) => ({
                                                title: t(`${value}`),
                                                value: value,
                                            }))}
                                            onChange={(value: string) => {
                                                return setFieldValue("payment_status", value);
                                            }}
                                            component={CustomSelect}
                                        />
                                    </div>
                                    <div>
                                        <Field
                                            name="grace_period"
                                            label={t('grace_period')}
                                            value={values?.grace_period}
                                            onChange={(value: string) => setFieldValue("grace_period", value)}
                                            component={CustomInput}
                                        />
                                    </div>
                                </div>
                            </ModalBody>
                            <ModalFooter>
                                <Button color="danger" variant="solid" onPress={handleDialogClose}>
                                    {t('close')}
                                </Button>
                                <Button color="primary" variant="solid" type="submit">
                                    {t('update')}
                                </Button>
                            </ModalFooter>
                        </Form>
                    );
                }}
            </Formik>
        </ModalBody>
    )
}

export default OrderEditPage