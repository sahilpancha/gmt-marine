import { CustomInput, CustomPhoneNumberInput, CustomSelect } from '@/FormikFields';
import { ResellerSchema } from '@/Schema/Reseller';
import resellerService from '@/services/reseller-service'; // create or point to your service
import { ExcludeCountryCode } from '@/utils/common-function';
import { HttpStatusCode, UserStatus } from '@/utils/enums';
import { Button, ModalBody, ModalFooter } from '@heroui/react';
import { Field, Form, Formik } from 'formik';
import { CitySelect, CountrySelect, StateSelect } from 'react-country-state-city';
import React from 'react';
import toast from 'react-hot-toast';
import "react-country-state-city/dist/react-country-state-city.css";
import authService from '@/services/auth-service';
import { useDispatch } from 'react-redux';
import { adminLogin } from '@/store/slices/authSlice';

interface UpdateProfileFormProps {
    user: any;
    onSubmit: () => void;
    handleDialogClose: () => void;
}

const UpdateProfileForm: React.FC<UpdateProfileFormProps> = ({ user, onSubmit, handleDialogClose }) => {
    const dispatch = useDispatch();

    const initialState = {
        first_name: "",
        last_name: "",
        email: "",
        phone_number: "",
        address_line1: "",
        address_line2: "",
        province: "",
        city: "",
        zip: "",
        country_code: '',
        mobile: ''
    };

    const getData = () => (user ? { ...user, status: [user.status], phone_number: user.country_code + user.phone_number } : initialState);

    const handleSubmit = async (values: any) => {
        const payload = {
            first_name: values.first_name,
            last_name: values.last_name,
            email: values.email,
            country_code: values.country_code,
            password: values.password,
            address_line1: values.address_line1,
            address_line2: values.address_line2,
            country: values.country,
            province: values.province,
            city: values.city,
            countryId: Number(values.countryId),
            provinceId: Number(values.provinceId),
            cityId: Number(values.cityId),
            zip: values.zip,
            phone_number: ExcludeCountryCode(values?.phone_number, values?.country_code)
        };

        await authService
            .updateProfile(user.id, payload as any)
            .then(response => {
                if (response?.data?.statusCode === HttpStatusCode.Success) {
                    toast.success("Profile updated successfully");
                    dispatch(adminLogin(response?.data?.data));
                    onSubmit();
                }
            })
    };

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
                                    label="First Name"
                                    value={values?.first_name}
                                    onChange={(value: string) => setFieldValue("first_name", value)}
                                    component={CustomInput}
                                />
                            </div>
                            <div>
                                <Field
                                    name="last_name"
                                    label="Last Name"
                                    value={values?.last_name}
                                    onChange={(value: string) => setFieldValue("last_name", value)}
                                    component={CustomInput}
                                />
                            </div>
                            <div>
                                <Field
                                    name="email"
                                    label="Email"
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
                                    label='Phone'
                                    placeholder='Phone'
                                    inputProps={{
                                        name: 'phone_number',
                                        required: true,
                                        autoFocus: true,
                                    }}
                                    countryCodeEditable={false}
                                    value={values?.phone_number}
                                    onChange={(value: string, country: any, e: any, formattedValue: any) => {
                                        setFieldValue('country_code', country?.dialCode || '');
                                        setFieldValue('mobile', formattedValue);
                                        setFieldValue('phone_number', value);
                                    }}
                                    component={CustomPhoneNumberInput}
                                />
                            </div>
                            <div>
                                <Field
                                    name="address_line1"
                                    label="Address Line 1"
                                    value={values?.address_line1}
                                    onChange={(value: string) => setFieldValue("address_line1", value)}
                                    component={CustomInput}
                                />
                            </div>
                            <div>
                                <Field
                                    name="address_line2"
                                    label="Address Line 2"
                                    value={values?.address_line2}
                                    onChange={(value: string) => setFieldValue("address_line2", value)}
                                    component={CustomInput}
                                />
                            </div>
                            <div>
                                <h6>Country</h6>
                                <CountrySelect
                                    inputClassName="!border-none !outline-none !ring-0 focus:!ring-0 !pb-0 !pt-0 text-black"
                                    defaultValue={{
                                        id: values.countryId,
                                        name: values.country
                                    } as any}
                                    onChange={(e: any) => {
                                        console.log(e)
                                        setFieldValue('countryId', e.id);
                                        setFieldValue('country', e.name);
                                    }}
                                    placeHolder="Select Country"
                                />
                            </div>

                            <div>
                                <h6>State</h6>
                                <StateSelect
                                    inputClassName="!border-none !outline-none !ring-0 focus:!ring-0 !pb-0 !pt-0 text-black"
                                    countryid={values.countryId}
                                    defaultValue={{
                                        id: values.provinceId,
                                        name: values.province
                                    } as any}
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
                                    defaultValue={{
                                        id: values.cityId,
                                        name: values.city
                                    } as any}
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
                                    label="ZIP Code"
                                    value={values?.zip}
                                    onChange={(value: string) => setFieldValue("zip", value)}
                                    component={CustomInput}
                                />
                            </div>
                        </div>
                    </ModalBody>

                    <ModalFooter className='!py-4 !px-6'>
                        <Button color="danger" variant="solid" onClick={handleDialogClose}>
                            Close
                        </Button>
                        <Button color="primary" variant="solid" type="submit">
                            Update
                        </Button>
                    </ModalFooter>
                </Form>
            )}
        </Formik>
    );
};

export default UpdateProfileForm;
