'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import { useRouter } from 'next13-progressbar';
import { useTranslations } from 'next-intl';
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';
import { Button, Link } from '@heroui/react';
import { CustomInput } from '@/FormikFields';

export default function LoginPage() {
    const router = useRouter();
    const params = useParams();
    const locale = (params && (params as any).locale) || (typeof window !== 'undefined' ? window.location.pathname.split('/')[1] : 'en');
    const t = useTranslations();

    const initialValues = { email: '', password: '' };
    const schema = Yup.object({
        email: Yup.string().email(t('validation_invalid_email')).required(t('validation_required')),
        password: Yup.string().min(6, t('validation_min', { min: 6 })).required(t('validation_required')),
    });

    const handleSignIn = async (values: any) => {
        console.log('login values', values);
        router.push(`/${locale}/reseller/dashboard`);
    };

    return (
        <div className="w-full max-w-md mx-auto">
            <Formik initialValues={initialValues} validationSchema={schema} onSubmit={handleSignIn}>
                {({ handleSubmit, values, setFieldValue, isSubmitting }) => (
                    <Form onSubmit={handleSubmit} className="space-y-4">
                        <h3 className="text-center">{t('form_login_button')}</h3>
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
                            <Field
                                name="password"
                                type="password"
                                label={t('form_password_label', { defaultValue: 'Password' })}
                                placeholder={t('form_password_label', { defaultValue: 'Password' })}
                                value={values.password}
                                onChange={(v: any) => setFieldValue('password', v)}
                                component={CustomInput}
                            />
                        </div>

                        <div>
                            <Button type="submit" variant="solid" disabled={isSubmitting} className="bg-gradient-primary w-full font-semibold">
                                {t('form_login_button', { defaultValue: 'Login' })}
                            </Button>
                        </div>

                        <p className="text-center text-small">
                            {t('form_signup_switch', { defaultValue: 'Need to create an account' })}?{' '}
                            <Link size="sm" className="cursor-pointer" href={`/${locale}/became-a-partner/signup`}>
                                {t('form_signup_button', { defaultValue: 'Sign up' })}
                            </Link>
                        </p>
                    </Form>
                )}
            </Formik>
        </div>
    );
}