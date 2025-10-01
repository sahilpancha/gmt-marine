'use client';

import { CustomInput } from '@/FormikFields';
import authService from '@/services/auth-service';
import { adminLogin } from '@/store/slices/authSlice';
import { HttpStatusCode } from '@/utils/enums';
import { Button } from '@heroui/react';
import { Field, Form, Formik } from 'formik';
import { useTranslations } from 'next-intl';
import { useParams } from 'next/navigation';
import { useRouter } from 'next13-progressbar';
import toast from 'react-hot-toast';
import { useDispatch } from 'react-redux';
import * as Yup from 'yup';

export default function ForgotPasswordPage() {
    const router = useRouter();
    const params = useParams();
    const locale = (params && (params as any).locale) || (typeof window !== 'undefined' ? window.location.pathname.split('/')[1] : 'en');
    const t = useTranslations();
    const dispatch = useDispatch();

    const initialValues = { email: '' };
    const schema = Yup.object({
        email: Yup.string().email(t('validation_invalid_email')).required(t('validation_required')),
    });

    const handleForgotPassword = async (values: any) => {
        await authService
            .forgotPassword(values)
            .then((response) => {
                if (response?.data?.statusCode === HttpStatusCode.Success) {
                    toast.success(response?.data?.message)
                    dispatch(adminLogin(response?.data?.data));
                    router.push(`/${locale}/became-a-partner/verify-otp`);
                }
            });
    };

    return (
        <div className="w-full max-w-md mx-auto">
            <Formik initialValues={initialValues} validationSchema={schema} onSubmit={handleForgotPassword}>
                {({ handleSubmit, values, setFieldValue, isSubmitting }) => (
                    <Form onSubmit={handleSubmit} className="space-y-4">
                        <h3 className="text-center">{t('form_forgot_password_button')}</h3>
                        <div>
                            <Field
                                name="email"
                                type="email"
                                label={t('form_email_label', { defaultValue: 'Email' })}
                                placeholder={t('form_email_label', { defaultValue: 'Email' })}
                                value={values.email}
                                onChange={(v: any) => setFieldValue('email', v)}
                                component={CustomInput}
                            />
                        </div>

                        <div>
                            <Button type="submit" variant="solid" disabled={isSubmitting} className="bg-gradient-primary w-full font-semibold">
                                {t('form_forgot_password_button', { defaultValue: 'Forgot Password' })}
                            </Button>
                        </div>
                    </Form>
                )}
            </Formik>
        </div>
    );
}