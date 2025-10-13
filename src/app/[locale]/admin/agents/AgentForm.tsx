import React from 'react';
import { Button, ModalBody, ModalFooter } from '@heroui/react';
import { Field, Form, Formik } from 'formik';
import toast from 'react-hot-toast';
import { CustomInput, CustomPhoneNumberInput, CustomSelect, CustomTextArea } from '@/FormikFields';
import { HttpStatusCode, UserStatus } from '@/utils/enums';
import { AgentSchema, AgentUpdateSchema, ResellerSchema } from '@/Schema/Reseller';
import { ExcludeCountryCode } from '@/utils/common-function';
import { CitySelect, CountrySelect, StateSelect } from 'react-country-state-city';
import agentService from '@/services/agent-service';
import "react-country-state-city/dist/react-country-state-city.css";
import { useTranslations } from 'next-intl';

interface AgentFormProps {
    agent: any;
    onSubmit: () => void;
    handleDialogClose: () => void;
}

const AgentForm: React.FC<AgentFormProps> = ({ agent, onSubmit, handleDialogClose }) => {
    const t = useTranslations();

    const initialState = {
        first_name: "",
        last_name: "",
        email: "",
        phone_number: "",
        address_line1: "",
        address_line2: "",
        country: "",
        countryId: "",
        province: "",
        provinceId: "",
        city: "",
        cityId: "",
        zip: "",
        currency: "",
        currencySymbol: "",
        status: [],
        country_code: '',
        password: '',
        confirm_password: '',
    };

    const getData = () => (agent ? { ...agent, status: [agent.status], phone_number: agent.country_code + agent.phone_number } : initialState);

    const handleSubmit = async (values: any) => {
        const payload = {
            ...values,
            countryId: Number(values.countryId),
            provinceId: Number(values.provinceId),
            cityId: Number(values.cityId),
            status: values.status[0] ?? values.status,
            phone_number: ExcludeCountryCode(values?.phone_number, values?.country_code),
        };

        delete payload.confirm_password;

        if (agent && agent.id) {
            delete payload.password;
            delete payload.email;
        }

        if (agent && agent.id) {
            const response = await agentService.updateAgent(agent.id, payload);
            if (response?.data?.statusCode === HttpStatusCode.Success) {
                toast.success(response?.data?.message);
                onSubmit();
            }
        } else {
            const response = await agentService.addAgent(payload);
            if (response?.data?.statusCode === HttpStatusCode.Success) {
                toast.success(response?.data?.message);
                onSubmit();
            }
        }
    };

    return (
        <Formik
            initialValues={getData()}
            onSubmit={handleSubmit}
            validationSchema={(agent && agent.id) ? AgentUpdateSchema : AgentSchema}
            enableReinitialize
        >
            {({ values, setFieldValue, handleSubmit }) => (
                <Form onSubmit={handleSubmit}>
                    <ModalBody>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3">
                            <div>
                                <Field
                                    name="first_name"
                                    label={t('first_name')}
                                    placeholder={t('first_name')}
                                    value={values?.first_name}
                                    onChange={(value: string) => setFieldValue("first_name", value)}
                                    component={CustomInput}
                                />
                            </div>
                            <div>
                                <Field
                                    name="last_name"
                                    label={t('last_name')}
                                    placeholder={t('last_name')}
                                    value={values?.last_name}
                                    onChange={(value: string) => setFieldValue("last_name", value)}
                                    component={CustomInput}
                                />
                            </div>
                            <div>
                                <Field
                                    name="email"
                                    disabled={agent && agent.id}
                                    label={t('email')}
                                    placeholder={t('email')}
                                    value={values?.email}
                                    onChange={(value: string) => setFieldValue("email", value)}
                                    type="email"
                                    component={CustomInput}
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
                            {!agent &&
                                <>
                                    <div>
                                        <Field
                                            name="password"
                                            type="password"
                                            label={t('form_password_label')}
                                            placeholder={t('form_password_placeholder')}
                                            value={values.password}
                                            onChange={(v: any) => setFieldValue('password', v)}
                                            component={CustomInput}
                                        />
                                    </div>
                                    <div>
                                        <Field
                                            name="confirm_password"
                                            type="password"
                                            label={t('form_confirm_password_label')}
                                            placeholder={t('form_confirm_password_placeholder')}
                                            value={values.confirm_password}
                                            onChange={(v: any) => setFieldValue('confirm_password', v)}
                                            component={CustomInput}
                                        />
                                    </div>
                                </>}
                            <div>
                                <Field
                                    name="address_line1"
                                    label={t('form_address1_label')}
                                    placeholder={t('form_address1_placeholder')}
                                    value={values?.address_line1}
                                    onChange={(value: string) => setFieldValue("address_line1", value)}
                                    component={CustomInput}
                                />
                            </div>
                            <Field
                                name="address_line2"
                                label={t('form_address2_label')}
                                placeholder={t('form_address2_placeholder')}
                                value={values?.address_line2}
                                onChange={(value: string) => setFieldValue("address_line2", value)}
                                component={CustomInput}
                            />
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
                                        setFieldValue('currency', e.currency);
                                        setFieldValue('currencySymbol', e.currency_symbol);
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
                                    placeholder={t('form_zip_label')}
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
                            {agent?.id ? t('update') : t('add')}
                        </Button>
                    </ModalFooter>
                </Form>
            )}
        </Formik>
    );
};

export default AgentForm;
