'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { Field, Form, Formik } from 'formik';
import * as Yup from 'yup';
import { Button, Link } from '@heroui/react';
import { CustomInput, CustomPhoneNumberInput } from '@/FormikFields';
import { FaAngleLeft } from "react-icons/fa6";
import { useParams, useRouter } from 'next/navigation';

export default function Page() {
    const router = useRouter();
    const params = useParams();
    const locale = (params && (params as any).locale) || (typeof window !== 'undefined' ? window.location.pathname.split('/')[1] : 'en');

    const t = useTranslations();
    const [selected, setSelected] = React.useState<React.Key>("login");

    const loginState = {
        email: '',
        password: ''
    };

    const signupState = {
        first_name: '',
        last_name: '',
        company: '',
        email: '',
        country_ode: '',
        phone: '',
        password: '',
        confirm_password: ''
    };

    const loginSchema = Yup.object({
        email: Yup.string().email(t('validation_invalid_email')).required(t('validation_required')),
        password: Yup.string().min(6, t('validation_min', { min: 6 })).required(t('validation_required')),
    });

    const signupSchema = Yup.object({
        first_name: Yup.string().required(t('validation_required')),
        last_name: Yup.string().required(t('validation_required')),
        company: Yup.string().nullable(),
        email: Yup.string().email(t('validation_invalid_email')).required(t('validation_required')),
        phone: Yup.string().nullable(),
        password: Yup.string().min(6, t('validation_min', { min: 6 })).required(t('validation_required')),
        confirm_password: Yup.string()
            .oneOf([Yup.ref('password')], t('validation_passwords_match'))
            .required(t('validation_required')),
    });

    const handleSignIn = (values: any) => {
        console.log("🚀 ~ handleSignIn ~ values:", values)
        router.push(`/${locale}/reseller/dashboard`);
    }

    const handleSignUp = (values: any) => {
        console.log("🚀 ~ handleSignUp ~ values:", values)
    }

    return (
        <div className="flex items-center justify-center w-full h-[calc(100vh-65px)] bg-[linear-gradient(135deg,#8DC84B,#ffffff)]">
            <div className={`flex flex-1 ${selected === 'login' ? "max-w-4xl" : "max-w-6xl"} shadow-lg rounded-[20px] ${selected === 'login' ? "h-[450px]" : "h-[550px]"} bg-white`}>
                <div>
                    <img
                        src="/hero-img.jpeg"
                        alt="Dima Handle Eco"
                        className='w-full h-full object-cover rounded-ss-[20px] rounded-es-[20px]'
                    />
                </div>

                <div className={`flex flex-col max-w-full ${selected === 'login' ? "w-[450px]" : "w-[650px]"} h-auto items-center justify-center p-6 relative`}>
                    <div className='absolute top-6 left-6 cursor-pointer text-2xl text-gray-600' onClick={() => router.push(`/${locale}`)}>
                        <FaAngleLeft />
                    </div>
                    <h1 className="text-4xl font-extrabold text-primary mb-8">
                        dima handle
                    </h1>
                    {selected === "login" ? (
                        <div className='w-full mx-auto'>
                            <Formik
                                initialValues={loginState}
                                validationSchema={loginSchema}
                                enableReinitialize
                                onSubmit={handleSignIn}
                            >
                                {({ handleSubmit, values, setFieldValue, isSubmitting, errors, touched }) => (
                                    <Form onSubmit={handleSubmit} className="max-w-md space-y-4">
                                        <div className='mb-3'>
                                            <Field
                                                name="email"
                                                type="email"
                                                label={t('form_email_label', { defaultValue: 'Email' })}
                                                placeholder={t('form_email_placeholder', { defaultValue: 'you@example.com' })}
                                                value={values.email}
                                                onChange={(value: string) => setFieldValue("email", value)}
                                                component={CustomInput}
                                            />
                                        </div>
                                        <div>
                                            <Field
                                                name="password"
                                                type="password"
                                                isRequired
                                                label={t('form_password_label', { defaultValue: 'Password' })}
                                                placeholder={t('form_password_placeholder', { defaultValue: '••••••••' })}
                                                value={values.password}
                                                onChange={(value: string) => setFieldValue("password", value)}
                                                component={CustomInput}
                                            />
                                        </div>
                                        <p className="text-center text-small">
                                            {t('form_signup_switch', { defaultValue: 'Need to create an account' })}?{" "}
                                            <Link size="sm" className='cursor-pointer' onPress={() => setSelected("sign-up")}>
                                                {t('form_signup_button', { defaultValue: 'Sign up' })}
                                            </Link>
                                        </p>
                                        <div>
                                            <Button type="submit" variant="solid" disabled={isSubmitting} className="bg-gradient-primary w-full font-semibold">
                                                {t('form_login_button', { defaultValue: 'Login' })}
                                            </Button>
                                        </div>
                                    </Form>
                                )}
                            </Formik>
                        </div>
                    ) : (
                        <div className='w-full mx-auto'>
                            <Formik
                                initialValues={signupState}
                                    validationSchema={signupSchema}
                                    enableReinitialize
                                onSubmit={handleSignUp}
                            >
                                {({ handleSubmit, values, setFieldValue, isSubmitting, errors }) => (
                                        <Form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3">
                                                <div>
                                                    <Field
                                                        name="first_name"
                                                        label={t('form_firstname_label', { defaultValue: 'First name' })}
                                                        placeholder={t('form_firstname_placeholder', { defaultValue: 'Jane' })}
                                                        value={values.first_name}
                                                        onChange={(value: string) => setFieldValue("first_name", value)}
                                                        component={CustomInput}
                                                    />
                                                </div>
                                                <div>
                                                    <Field
                                                        name="last_name"
                                                        label={t('form_lastname_label', { defaultValue: 'Last Name' })}
                                                        placeholder={t('form_lastname_placeholder', { defaultValue: 'Doe' })}
                                                        value={values.last_name}
                                                        onChange={(value: string) => setFieldValue("last_name", value)}
                                                        component={CustomInput}
                                                    />
                                                </div>
                                                <div>
                                                    <Field
                                                        name="email"
                                                        type="email"
                                                        label={t('form_email_label', { defaultValue: 'Email' })}
                                                        placeholder={t('form_email_placeholder', { defaultValue: 'you@example.com' })}
                                                        value={values.email}
                                                        onChange={(value: string) => setFieldValue('email', value)}
                                                        component={CustomInput}
                                                    />
                                                </div>
                                                <div>
                                                    <Field
                                                        country={'in'}
                                                        type="tel"
                                                        name='phone'
                                                        label={t('form_phone_label', { defaultValue: 'Phone' })}
                                                        placeholder={t('form_phone_placeholder', { defaultValue: '+90 5xx xxx xxxx' })}
                                                        inputProps={{
                                                            name: 'phone',
                                                            required: true,
                                                            autoFocus: true,
                                                        }}
                                                        value={values?.phone}
                                                        onChange={(value: string, country: any, e: any, formattedValue: any) => {
                                                            // setFieldValue('countryCode', country.dialCode);
                                                            // const newValue = formattedValue.replace(`+${country.dialCode} `, '').replace(/\s+/g, '');
                                                            setFieldValue('phone', `+${value}`);
                                                        }}
                                                        component={CustomPhoneNumberInput}
                                                    />
                                                </div>
                                                <div>
                                                    <Field
                                                        name="password"
                                                        type="password"
                                                        label={t('form_password_label', { defaultValue: 'Password' })}
                                                        placeholder={t('form_password_placeholder', { defaultValue: '••••••••' })}
                                                        value={values.password}
                                                        onChange={(value: string) => setFieldValue('password', value)}
                                                        component={CustomInput}
                                                    />
                                                </div>
                                                <div>
                                                    <Field
                                                        name="confirm_password"
                                                        type="password"
                                                        label={t('form_confirm_password_label', { defaultValue: 'Confirm password' })}
                                                        placeholder={t('form_confirm_password_placeholder', { defaultValue: '••••••••' })}
                                                        value={values.confirm_password}
                                                        onChange={(value: string) => setFieldValue('confirm_password', value)}
                                                        component={CustomInput}
                                                    />
                                                </div>
                                            </div>

                                            <p className="text-center text-sm">
                                                {t('form_login_switch', { defaultValue: 'Already have an account' })}?{" "}
                                                <Link size="sm" className="cursor-pointer" onPress={() => setSelected("login")}>
                                                    {t('form_login_button', { defaultValue: 'Login' })}
                                                </Link>
                                            </p>

                                            <div className="flex gap-3">
                                                <Button
                                                    type="submit"
                                                    variant="solid"
                                                    disabled={isSubmitting}
                                                    className="bg-gradient-primary w-full font-semibold"
                                                >
                                                    {t('form_signup_button', { defaultValue: 'Sign up' })}
                                                </Button>
                                            </div>
                                        </Form>
                                    )}
                            </Formik>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}