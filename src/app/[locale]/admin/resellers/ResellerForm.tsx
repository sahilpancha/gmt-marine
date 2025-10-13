import { CustomInput, CustomPhoneNumberInput, CustomSelect } from '@/FormikFields';
import resellerService from '@/services/reseller-service'; // create or point to your service
import { ExcludeCountryCode } from '@/utils/common-function';
import { HttpStatusCode, UserStatus } from '@/utils/enums';
import { Button, ModalBody, ModalFooter } from '@heroui/react';
import { Field, Form, Formik } from 'formik';
import { useTranslations } from 'next-intl';
import React from 'react';
import { CitySelect, CountrySelect, StateSelect } from 'react-country-state-city';
import "react-country-state-city/dist/react-country-state-city.css";
import toast from 'react-hot-toast';
import * as Yup from 'yup';
interface ResellerFormProps {
    reseller: any;
    onResellerUpdate: () => void;
    handleDialogClose: () => void;
}

const ResellerForm: React.FC<ResellerFormProps> = ({ reseller, onResellerUpdate, handleDialogClose }) => {
    const t = useTranslations();

    const initialState = {
        first_name: "",
        last_name: "",
        email: "",
        phone_number: "",
        address_line1: "",
        address_line2: "",
        country: "",
        countryId: 0,
        province: "",
        provinceId: 0,
        city: "",
        cityId: 0,
        zip: "",
        status: [],
        country_code: '',
        mobile: '',
        currency: '',
        currencySymbol: '',
    };

    const getData = () => (reseller ? { ...reseller, status: [reseller.status], phone_number: reseller.country_code + reseller.phone_number } : initialState);

    const handleSubmit = async (values: any) => {
        const payload = {
            ...values,
            status: values.status[0] ?? values.status,
            phone_number: ExcludeCountryCode(values?.phone_number, values?.country_code),
            currency: String(values.currency),
            currencySymbol: String(values.currencySymbol),
        };

        await resellerService
            .updateReseller(reseller.id, payload as any)
            .then(response => {
                if (response?.data?.statusCode === HttpStatusCode.Success) {
                    toast.success(response?.data?.message);
                    onResellerUpdate();
                }
            })
    };

    const ResellerSchema = Yup.object().shape({
        first_name: Yup.string().required(t('validation_required')),
        last_name: Yup.string().required(t('validation_required')),
        email: Yup.string().email(t('validation_invalid_email')).required(t('validation_required')),
        phone_number: Yup.string().required(t('validation_required')),
        address_line1: Yup.string().required(t('validation_required')),
        address_line2: Yup.string().required(t('validation_required')),
        country: Yup.string().required(t('validation_required')),
        province: Yup.string().required(t('validation_required')),
        city: Yup.string().required(t('validation_required')),
        zip: Yup.string().required(t('validation_required'))
    });

    return (
        <Formik
            initialValues={getData()}
            onSubmit={handleSubmit}
            validationSchema={ResellerSchema}
            enableReinitialize
        >
            {({ values, setFieldValue, handleSubmit, errors }) => (
                <Form onSubmit={handleSubmit}>
                    <ModalBody>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3">
                            <div>
                                <Field
                                    name="first_name"
                                    label={t('first_name')}
                                    value={values?.first_name}
                                    onChange={(value: string) => setFieldValue("first_name", value)}
                                    component={CustomInput}
                                />
                            </div>
                            <div>
                                <Field
                                    name="last_name"
                                    label={t('last_name')}
                                    value={values?.last_name}
                                    onChange={(value: string) => setFieldValue("last_name", value)}
                                    component={CustomInput}
                                />
                            </div>
                            <div>
                                <Field
                                    name="email"
                                    label={t('email')}
                                    disabled
                                    value={values?.email}
                                    onChange={(value: string) => setFieldValue("email", value)}
                                    type="email" component={CustomInput}
                                />
                            </div>
                            <div>
                                <Field
                                    country={'in'}
                                    type="tel"
                                    name='phone_number'
                                    label={t('phone')}
                                    placeholder={t('phone')}
                                    inputProps={{
                                        name: 'phone_number',
                                        required: true,
                                        autoFocus: true,
                                    }}
                                    countryCodeEditable={false}
                                    value={values?.phone_number}
                                    onChange={(value: string, country: any) => {
                                        setFieldValue('country_code', country?.dialCode || '');
                                        setFieldValue('phone_number', value);
                                    }}
                                    component={CustomPhoneNumberInput}
                                />
                            </div>
                            <div>
                                <Field
                                    name="address_line1"
                                    label={t('form_address1_label')}
                                    value={values?.address_line1}
                                    onChange={(value: string) => setFieldValue("address_line1", value)}
                                    component={CustomInput}
                                />
                            </div>
                            <div>
                                <Field
                                    name="address_line2"
                                    label={t('form_address2_label')}
                                    value={values?.address_line2}
                                    onChange={(value: string) => setFieldValue("address_line2", value)}
                                    component={CustomInput}
                                />
                            </div>
                            <div>
                                <h6>{t('form_country_label')}</h6>
                                <CountrySelect
                                    inputClassName="!border-none !outline-none !ring-0 focus:!ring-0 !pb-0 !pt-0 text-black"
                                    defaultValue={{
                                        id: values.countryId,
                                        name: values.country
                                    } as any}
                                    onChange={(e: any) => {
                                        setFieldValue('countryId', e.id);
                                        setFieldValue('country', e.name);
                                    }}
                                    placeHolder={t('form_country_placeholder')}
                                />
                            </div>

                            <div>
                                <h6>{t('form_province_label')}</h6>
                                <StateSelect
                                    inputClassName="!border-none !outline-none !ring-0 focus:!ring-0 !pb-0 !pt-0 text-black"
                                    countryid={values.countryId}
                                    defaultValue={{
                                        id: values.provinceId,
                                        name: values.province
                                    } as any}
                                    onChange={(e: any) => {
                                        setFieldValue('provinceId', e.id);
                                        setFieldValue('province', e.name);
                                        setFieldValue('currency', e.currency);
                                        setFieldValue('currencySymbol', e.currency_symbol);
                                    }}
                                    placeHolder={t('form_province_placeholder')}
                                />
                            </div>

                            <div>
                                <h6>{t('form_city_label')}</h6>
                                <CitySelect
                                    inputClassName="!border-none !outline-none !ring-0 focus:!ring-0 !pb-0 !pt-0 text-black"
                                    countryid={values.countryId}
                                    stateid={values.provinceId}
                                    defaultValue={{
                                        id: values.cityId,
                                        name: values.city
                                    } as any}
                                    onChange={(e: any) => {
                                        setFieldValue('cityId', e.id);
                                        setFieldValue('city', e.name);
                                    }}
                                    placeHolder={t('form_city_placeholder')}
                                />
                            </div>
                            <div>
                                <Field
                                    name="zip"
                                    label={t('form_zip_label')}
                                    value={values?.zip}
                                    onChange={(value: string) => setFieldValue("zip", value)}
                                    component={CustomInput}
                                />
                            </div>
                            <div>
                                <Field
                                    name="status"
                                    label={t('status')}
                                    placeholder={t('select_status')}
                                    value={values?.status}
                                    options={Object.entries(UserStatus).map(([type, value]) => ({
                                        title: t(value),
                                        value: value,
                                    }))}
                                    onChange={(value: string) => setFieldValue("status", value)}
                                    component={CustomSelect}
                                />
                            </div>
                        </div>
                    </ModalBody>

                    <ModalFooter className='!py-4 !px-6'>
                        <Button color="danger" variant="solid" onClick={handleDialogClose}>
                            {t('close')}
                        </Button>
                        <Button color="primary" variant="solid" type="submit">
                            {reseller?.id ? t('update') : t('add')}
                        </Button>
                    </ModalFooter>
                </Form>
            )}
        </Formik>
    );
};

export default ResellerForm;
