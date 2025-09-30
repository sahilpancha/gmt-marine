'use client';

import { CustomInput, CustomOtpInput } from '@/FormikFields';
import authService from '@/services/auth-service';
import { adminLogin } from '@/store/slices/authSlice';
import { HttpStatusCode } from '@/utils/enums';
import { Button, Link } from '@heroui/react';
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
    const dispatch = useDispatch();

    const initialValues = { otp: '' };
    const schema = Yup.object({
        otp: Yup.string().required(t('validation_required')),
    });

    const handleResendOtp = async () => {
        await authService
            .resendOTP()
            .then((response) => {
                if (response?.data?.statusCode === HttpStatusCode.Success) {
                    toast.success(response?.data?.message)
                    dispatch(adminLogin(response?.data?.data));
                }
            });
    };

    const handleVerifyOtp = async (values: any) => {
        await authService
            .verifyOTP(values)
            .then((response) => {
                if (response?.data?.statusCode === HttpStatusCode.Success) {
                    toast.success(response?.data?.message)
                    dispatch(adminLogin(response?.data?.data));
                    router.push(`/${locale}/became-a-partner/reset-password`);
                }
            });
    };

    return (
        <div className="w-full max-w-md mx-auto">
            <Formik initialValues={initialValues} validationSchema={schema} onSubmit={handleVerifyOtp}>
                {({ handleSubmit, values, setFieldValue, isSubmitting }) => (
                    <Form onSubmit={handleSubmit} className="space-y-4">
                        <h3 className="text-center">{t('form_verify_otp_button')}</h3>
                        <div>
                            <Field
                                name="otp"
                                length={6}
                                value={values?.otp}
                                label="OTP"
                                onChange={(value: string) => setFieldValue('otp', value)}
                                component={CustomOtpInput}
                            />
                        </div>
                        <p className="text-end text-small">
                            <Link size="sm" className="cursor-pointer" href="#" onClick={handleResendOtp}>
                                {t('form_resend_otp_button', { defaultValue: 'Resend OTP' })}
                            </Link>
                        </p>

                        <div>
                            <Button type="submit" variant="solid" disabled={isSubmitting} className="bg-gradient-primary w-full font-semibold">
                                {t('form_verify_otp_button', { defaultValue: 'Verify OTP' })}
                            </Button>
                        </div>
                    </Form>
                )}
            </Formik>
        </div>
    );
}