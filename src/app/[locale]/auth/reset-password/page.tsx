'use client';

import { CustomInput } from '@/FormikFields';
import authService from '@/services/auth-service';
import { HttpStatusCode } from '@/utils/enums';
import { Button } from '@heroui/react';
import { Field, Form, Formik } from 'formik';
import { useTranslations } from 'next-intl';
import { useParams } from 'next/navigation';
import { useRouter } from 'next13-progressbar';
import toast from 'react-hot-toast';
import { useDispatch } from 'react-redux';
import * as Yup from 'yup';

export default function LoginPage() {
    const router = useRouter();
    const params = useParams();
    const locale = (params && (params as any).locale) || (typeof window !== 'undefined' ? window.location.pathname.split('/')[1] : 'en');
    const t = useTranslations();

    const initialValues = { new_password: '', confirm_password: '' };
    const schema = Yup.object({
        new_password: Yup.string().min(6, t('validation_min', { min: 6 })).required(t('validation_required')),
        confirm_password: Yup.string().oneOf([Yup.ref('new_password')], t('validation_passwords_match')).required(t('validation_required')),
    });

    const handleResetPassword = async (values: any) => {
        await authService
            .resetPassword(values)
            .then((response) => {
                if (response?.data?.statusCode === HttpStatusCode.Success) {
                    toast.success(response?.data?.message)
                    router.push(`/${locale}/became-a-partner/login`);
                }
            });
    };

    return (
        <div className="w-full max-w-md mx-auto">
            <Formik initialValues={initialValues} validationSchema={schema} onSubmit={handleResetPassword}>
                {({ handleSubmit, values, setFieldValue, isSubmitting }) => (
                    <Form onSubmit={handleSubmit} className="space-y-4">
                        <h3 className="text-center">{t('form_reset_password_button')}</h3>
                        <div>
                            <Field
                                name="new_password"
                                type="password"
                                label={t('form_new_password_label', { defaultValue: 'New Password' })}
                                placeholder={t('form_new_password_label', { defaultValue: 'New Password' })}
                                value={values.new_password}
                                onChange={(v: any) => setFieldValue('new_password', v)}
                                component={CustomInput}
                            />
                        </div>
                        <div>
                            <Field
                                name="confirm_password"
                                type="password"
                                label={t('form_confirm_password_label', { defaultValue: 'Confirm Password' })}
                                placeholder={t('form_confirm_password_label', { defaultValue: 'Confirm Password' })}
                                value={values.confirm_password}
                                onChange={(v: any) => setFieldValue('confirm_password', v)}
                                component={CustomInput}
                            />
                        </div>

                        <div>
                            <Button type="submit" variant="solid" disabled={isSubmitting} className="bg-gradient-primary w-full font-semibold">
                                {t('form_reset_password_button', { defaultValue: 'Reset Password' })}
                            </Button>
                        </div>
                    </Form>
                )}
            </Formik>
        </div>
    );
}