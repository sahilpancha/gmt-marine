import React from 'react';
import { Button, ModalBody, ModalFooter } from '@heroui/react';
import { Field, Form, Formik } from 'formik';
import toast from 'react-hot-toast';
import { CustomInput, CustomPhoneNumberInput, CustomSelect, CustomTextArea } from '@/FormikFields';
import { HttpStatusCode, userRole, UserStatus } from '@/utils/enums';
import { AgentSchema, AgentUpdateSchema, ResellerSchema, UserSchema, UserUpdateSchema } from '@/Schema/Reseller';
import { ExcludeCountryCode } from '@/utils/common-function';
import { CitySelect, CountrySelect, StateSelect } from 'react-country-state-city';
import agentService from '@/services/agent-service';
import "react-country-state-city/dist/react-country-state-city.css";
import { useTranslations } from 'next-intl';
import adminService from '@/services/admin-service';

interface UserFormProps {
    user: any;
    onSubmit: () => void;
    handleDialogClose: () => void;
}

const UserForm: React.FC<UserFormProps> = ({ user, onSubmit, handleDialogClose }) => {
    const t = useTranslations();

    const initialState = {
        first_name: "",
        last_name: "",
        email: "",
        phone_number: "",
        password: '',
        role: [],
        confirm_password: '',
    };

    const getData = () => (user ? { ...user, role: [user.role], phone_number: user.country_code + user.phone_number } : initialState);

    const handleSubmit = async (values: any) => {
        console.log("🚀 ~ handleSubmit ~ values:", values)
        
        const payload = {
            ...values,
            role: values.role[0],
            phone_number: ExcludeCountryCode(values?.phone_number, values?.country_code),
        };
        console.log("🚀 ~ handleSubmit ~ payload:", payload)
        console.log("🚀 ~ handleSubmit ~ user:", user)

        delete payload.confirm_password;
        if(payload.id) delete payload.id;
        if(payload.createdAt) delete payload.createdAt;
        if(payload.index) delete payload.index;

        if (user && user.id) {
            delete payload.password;
            delete payload.email;
        }

        if (user && user.id) {
            const response = await adminService.updateUser(user.id, payload);
            if (response?.data?.statusCode === HttpStatusCode.Success) {
                toast.success(response?.data?.message);
                onSubmit();
            }
        } else {
            const response = await adminService.addUser(payload);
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
            validationSchema={(user && user.id) ? UserUpdateSchema : UserSchema}
            enableReinitialize
        >
            {({ values, setFieldValue, handleSubmit }) => {
                console.log("🚀 ~ UserForm ~ values:", values)
                return <Form onSubmit={handleSubmit}>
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
                                    disabled={user && user.id}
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

                            {!user &&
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
                            <div className="">
                                <Field
                                    label={t('select_role')}
                                    placeholder={t('select_role')}
                                    name="role"
                                    value={values?.role}
                                    options={Object.entries(userRole).map(([type, value]) => ({
                                        title: t(value),
                                        value: value,
                                    }))}
                                    component={CustomSelect}
                                    onChange={(value: string) => {
                                        setFieldValue('role', value);
                                        // const values = formRef.current?.values
                                        //     ? formRef.current.values
                                        //     : initialState;
                                        // pageRef.current = { ...pageRef.current, page: Digits.One };
                                        // formRef.current = {
                                        //     values: { ...values, status: value },
                                        // };
                                        // debouncedResults(formRef.current?.values);
                                    }}
                                // className="form-input w-[250px]"
                                />
                            </div>
                            {/* <div>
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
                            </div> */}
                        </div>
                    </ModalBody>

                    <ModalFooter className='!py-4 !px-6'>
                        <Button color="danger" variant="solid" onClick={handleDialogClose}>
                            {t('close')}
                        </Button>
                        <Button color="primary" variant="solid" type="submit">
                            {user?.id ? t('update') : t('add')}
                        </Button>
                    </ModalFooter>
                </Form>;
            }}
        </Formik>
    );
};

export default UserForm;
