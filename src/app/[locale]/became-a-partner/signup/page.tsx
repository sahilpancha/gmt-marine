'use client';

import { CustomInput, CustomPhoneNumberInput } from '@/FormikFields';
import { ISellerSignupModel } from '@/models/seller';
import resellerService from '@/services/reseller-service';
import { convertPhoneNumberValue, ExcludeCountryCode } from '@/utils/common-function';
import { HttpStatusCode } from '@/utils/enums';
import { Button, Link } from '@heroui/react';
import { Field, Form, Formik } from 'formik';
import { useTranslations } from 'next-intl';
import { useParams } from 'next/navigation';
import { useRouter } from 'next13-progressbar';
import React, { useState } from 'react';
import toast from 'react-hot-toast';
import {
    CitySelect,
    CountrySelect,
    StateSelect,
} from "react-country-state-city";
import "react-country-state-city/dist/react-country-state-city.css";

import * as Yup from 'yup';

export default function SignupPage() {
    const router = useRouter();
    const params = useParams();
    const locale = (params && (params as any).locale) || (typeof window !== 'undefined' ? window.location.pathname.split('/')[1] : 'en');
    const t = useTranslations();

    const [step, setStep] = React.useState<number>(1);

    const initialValues: ISellerSignupModel = {
        first_name: '',
        last_name: '',
        email: '',
        country_code: '',
        phone_number: '',
        password: '',
        confirm_password: '',
        address_line1: '',
        address_line2: '',
        country: '',
        countryId: 0,
        province: '',
        provinceId: 0,
        city: '',
        cityId: 0,
        zip: '',
        currency: '',
        currencySymbol: '',
    };

    const step1Schema = Yup.object({
        first_name: Yup.string().required(t('validation_required')),
        last_name: Yup.string().required(t('validation_required')),
        email: Yup.string().email(t('validation_invalid_email')).required(t('validation_required')),
        phone_number: Yup.string().required(t('validation_required')),
        password: Yup.string().min(6, t('validation_min', { min: 6 })).required(t('validation_required')),
        confirm_password: Yup.string().oneOf([Yup.ref('password')], t('validation_passwords_match')).required(t('validation_required')),
    });

    const step2Schema = Yup.object({
        address_line1: Yup.string().required(t('validation_required')),
        address_line2: Yup.string().required(t('validation_required')),
        country: Yup.string().required(t('validation_required')),
        province: Yup.string().required(t('validation_required')),
        city: Yup.string().required(t('validation_required')),
        zip: Yup.string().required(t('validation_required'))
    });

    const yupToFormErrors = (err: any) => {
        const errors: Record<string, string> = {};
        if (err && err.inner && Array.isArray(err.inner)) {
            err.inner.forEach((e: any) => { if (e.path && !errors[e.path]) errors[e.path] = e.message; });
        } else if (err && err.path) {
            errors[err.path] = err.message;
        }
        return errors;
    };

    const handleSignUp = async (values: any) => {
        const payload = {
            ...values,
            phone_number: ExcludeCountryCode(values?.phone_number, values?.country_code)
        };

        delete payload.confirm_password;

        await resellerService
            .signup(payload)
            .then((response) => {
                if (response?.data?.statusCode === HttpStatusCode.Success) {
                    toast.success(response?.data?.message)
                    router.push(`/${locale}/after-signup`);
                }
            });
    };

    return (
        <div className='w-full mx-auto'>
            <Formik
                initialValues={initialValues}
                enableReinitialize
                onSubmit={async (values, { setSubmitting, setErrors }) => {
                    setSubmitting(true);
                    try {
                        if (step === 1) {
                            // validate step 1
                            await step1Schema.validate(values, { abortEarly: false });
                            setErrors({});
                            setStep(2);
                            setSubmitting(false);
                            return;
                        } else {
                            // validate step 2
                            await step2Schema.validate(values, { abortEarly: false });
                            // final submit
                            await handleSignUp(values);
                            setSubmitting(false);
                            return;
                        }
                    } catch (err) {
                        const formErrors = yupToFormErrors(err);
                        setErrors(formErrors);
                        setSubmitting(false);
                        return;
                    }
                }}
            >
                {({ handleSubmit, values, setFieldValue, isSubmitting, errors, setErrors }) => {
                    return (
                        <Form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
                            <h3 className="text-center">{t('form_signup_button')}</h3>
                            {step === 1 ? (
                                <>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3">
                                        <div>
                                            <Field
                                                name="first_name"
                                                label={t('form_firstname_label', { defaultValue: 'First name' })}
                                                placeholder={t('form_firstname_label', { defaultValue: 'First name' })}
                                                value={values.first_name}
                                                onChange={(value: string) => setFieldValue("first_name", value)}
                                                component={CustomInput}
                                            />
                                        </div>
                                        <div>
                                            <Field
                                                name="last_name"
                                                label={t('form_lastname_label', { defaultValue: 'Last Name' })}
                                                placeholder={t('form_lastname_label', { defaultValue: 'Last Name' })}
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
                                                placeholder={t('form_email_label', { defaultValue: 'Email' })}
                                                value={values.email}
                                                onChange={(value: string) => setFieldValue('email', value)}
                                                component={CustomInput}
                                            />
                                        </div>
                                        <div>
                                            <Field
                                                country={'in'}
                                                type="tel"
                                                name='phone_number'
                                                label={t('form_phone_label', { defaultValue: 'Phone' })}
                                                placeholder={t('form_phone_label', { defaultValue: 'Phone' })}
                                                inputProps={{
                                                    name: 'phone_number',
                                                    required: true,
                                                    autoFocus: true,
                                                }}
                                                countryCodeEditable={false}
                                                value={values?.phone_number}
                                                onChange={(value: string, country: any, e: any, formattedValue: any) => {
                                                    setFieldValue('country_code', country?.dialCode || '');
                                                    setFieldValue('phone_number', value);
                                                }}
                                                component={CustomPhoneNumberInput}
                                            />
                                        </div>
                                        <div>
                                            <Field
                                                name="password"
                                                type="password"
                                                label={t('form_password_label', { defaultValue: 'Password' })}
                                                placeholder={t('form_password_label', { defaultValue: 'Password' })}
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
                                                placeholder={t('form_confirm_password_label', { defaultValue: 'Confirm password' })}
                                                value={values.confirm_password}
                                                onChange={(value: string) => setFieldValue('confirm_password', value)}
                                                component={CustomInput}
                                            />
                                        </div>

                                    </div>

                                    <div className="flex gap-3">
                                        <Button
                                            type="submit"
                                            variant="solid"
                                            disabled={isSubmitting}
                                            className="bg-gradient-primary w-full font-semibold"
                                        >
                                            {t('form_next_button', { defaultValue: 'Next' })}
                                        </Button>
                                    </div>

                                    <p className="text-center text-sm">
                                        {t('form_login_switch', { defaultValue: 'Already have an account' })}?{" "}
                                        <Link size="sm" className="cursor-pointer" href={`/${locale}/became-a-partner/login`}>
                                            {t('form_login_button', { defaultValue: 'Login' })}
                                        </Link>
                                    </p>
                                </>
                            ) : (
                                <>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3">
                                        <div>
                                            <Field
                                                name="address_line1"
                                                label={t('form_address1_label', { defaultValue: 'Address Line 1' })}
                                                placeholder={t('form_address1_label', { defaultValue: 'Address Line 1' })}
                                                value={values.address_line1}
                                                onChange={(value: string) => setFieldValue('address_line1', value)}
                                                component={CustomInput}
                                            />
                                        </div>
                                        <div>
                                            <Field
                                                name="address_line2"
                                                label={t('form_address2_label', { defaultValue: 'Address Line 2' })}
                                                placeholder={t('form_address2_label', { defaultValue: 'Address Line 2' })}
                                                value={values.address_line2}
                                                onChange={(value: string) => setFieldValue('address_line2', value)}
                                                component={CustomInput}
                                            />
                                        </div>

                                        {/* <div>
                                            <Field
                                                name="country"
                                                label={t('form_country_label', { defaultValue: 'Country' })}
                                                placeholder={t('form_country_label', { defaultValue: 'Country' })}
                                                value={values.country}
                                                onChange={(value: string) => setFieldValue('country', value)}
                                                component={CustomInput}
                                            />
                                        </div>
                                        <div>
                                            <Field
                                                name="province"
                                                label={t('form_province_label', { defaultValue: 'Province/State' })}
                                                placeholder={t('form_province_label', { defaultValue: 'Province/State' })}
                                                value={values.province}
                                                onChange={(value: string) => setFieldValue('province', value)}
                                                component={CustomInput}
                                            />
                                        </div>
                                        <div>
                                            <Field
                                                name="city"
                                                label={t('form_city_label', { defaultValue: 'City' })}
                                                placeholder={t('form_city_label', { defaultValue: 'City' })}
                                                value={values.city}
                                                onChange={(value: string) => setFieldValue('city', value)}
                                                component={CustomInput}
                                            />
                                        </div> */}
                                        <div>
                                            <h6>Country</h6>
                                            <CountrySelect
                                                inputClassName="!border-none !outline-none !ring-0 focus:!ring-0 !pb-0 !pt-0 text-black"
                                                onChange={(e: any) => {
                                                    console.log("🚀 ~ e:", e.currency_symbol);
                                                    setFieldValue('countryId', e.id);
                                                    setFieldValue('country', e.name);
                                                    setFieldValue('currency', e.currency);
                                                    setFieldValue('currencySymbol', e.currency_symbol);
                                                }}
                                                placeHolder="Select Country"
                                            />
                                        </div>

                                        <div>
                                            <h6>State</h6>
                                            <StateSelect
                                                inputClassName="!border-none !outline-none !ring-0 focus:!ring-0 !pb-0 !pt-0 text-black"
                                                countryid={values.countryId}
                                                onChange={(e: any) => {
                                                    console.log(e)
                                                    setFieldValue('provinceId', e.id);
                                                    setFieldValue('province', e.name);
                                                }}
                                                placeHolder="Select State"
                                            />
                                        </div>

                                        <div>
                                            <h6>City</h6>
                                            <CitySelect
                                                inputClassName="!border-none !outline-none !ring-0 focus:!ring-0 !pb-0 !pt-0 text-black"
                                                countryid={values.countryId}
                                                stateid={values.provinceId}
                                                onChange={(e: any) => {
                                                    setFieldValue('cityId', e.id);
                                                    setFieldValue('city', e.name);
                                                }}
                                                placeHolder="Select City"
                                            />
                                        </div>
                                        <div>
                                            <Field
                                                name="zip"
                                                label={t('form_zip_label', { defaultValue: 'ZIP/Postal' })}
                                                placeholder={t('form_zip_label', { defaultValue: 'ZIP/Postal' })}
                                                value={values.zip}
                                                onChange={(value: string) => setFieldValue('zip', value)}
                                                component={CustomInput}
                                            />
                                        </div>
                                    </div>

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
                                </>
                            )}
                        </Form>
                    )
                }}
            </Formik>
        </div>
    );
}