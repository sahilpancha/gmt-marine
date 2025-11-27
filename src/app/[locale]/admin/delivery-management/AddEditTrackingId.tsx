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
import * as Yup from "yup";

interface OrderDetailPageProps {
    order: IOrderTableRow | null;
    handleDialogClose: () => void;
    refectch: () => void;
}

export const trackingValidationSchema = Yup.object().shape({
    tracking_id: Yup.string()
        .trim()
        .required("Tracking ID is required"),
    delivery_partner: Yup.string()
        .trim()
        .required("Delivery Partner is required")
});

const AddEditTrackingId: React.FC<OrderDetailPageProps> = ({ order, handleDialogClose, refectch }) => {
    console.log("🚀 ~ AddEditTrackingId ~ order:", order)
    const t = useTranslations();

    const handleSubmit = async (values: any) => {
        const payload = {
            delivery_partner: values?.delivery_partner,
            tracking_id: values?.tracking_id,
            status: 'shipped',
        }
        const response: any = await orderService.updateOrder(Number(order?.id), payload);
        if (response?.data.statusCode === HttpStatusCode.Success) {
            toast.success(response?.data?.message);
            refectch?.()
        }
    }

    const initialValues = {
        delivery_partner: order?.delivery_partner ? order?.delivery_partner : '',
        tracking_id: order?.tracking_id ? order?.tracking_id : ''
    }
    return (
        <ModalBody className=''>

            <Formik
                initialValues={initialValues}
                onSubmit={handleSubmit}
                enableReinitialize
                validationSchema={trackingValidationSchema}
            >
                {(props) => {
                    const { values, handleSubmit, setFieldValue } = props;
                    return (
                        <Form onSubmit={handleSubmit}>
                            <ModalBody >
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3">
                                    <div>
                                        <Field
                                            name="delivery_partner"
                                            label={t('delivery_partner')}
                                            value={values?.delivery_partner}
                                            onChange={(value: string) => setFieldValue("delivery_partner", value)}
                                            component={CustomInput}
                                        />
                                    </div>
                                    <div>
                                        <Field
                                            name="tracking_id"
                                            label={t('tracking_id')}
                                            value={values?.tracking_id}
                                            onChange={(value: string) => setFieldValue("tracking_id", value)}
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

export default AddEditTrackingId;