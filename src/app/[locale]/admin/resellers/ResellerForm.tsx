import { CustomInput, CustomPhoneNumberInput, CustomSelect } from '@/FormikFields';
import { ResellerSchema } from '@/Schema/Reseller';
import resellerService from '@/services/reseller-service'; // create or point to your service
import { ExcludeCountryCode } from '@/utils/common-function';
import { HttpStatusCode, UserStatus } from '@/utils/enums';
import { Button, ModalBody, ModalFooter } from '@heroui/react';
import { Field, Form, Formik } from 'formik';
import React from 'react';
import toast from 'react-hot-toast';

interface ResellerFormProps {
    reseller: any;
    onResellerUpdate: () => void;
    handleDialogClose: () => void;
}

const ResellerForm: React.FC<ResellerFormProps> = ({ reseller, onResellerUpdate, handleDialogClose }) => {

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
        status: [],
        country_code: '',
        mobile: ''
    };

    const getData = () => (reseller ? { ...reseller, status: [reseller.status], phone_number: reseller.country_code + reseller.phone_number } : initialState);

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
            zip: values.zip,
            status: values.status[0] ?? values.status,
            phone_number: ExcludeCountryCode(values?.phone_number, values?.country_code)
        };

        await resellerService
            .updateReseller(reseller.id, payload as any)
            .then(response => {
                if (response?.data?.statusCode === HttpStatusCode.Success) {
                    toast.success("Reseller updated successfully");
                    onResellerUpdate();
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
                        <div className="flex justify-between gap-1">
                            <Field
                                name="first_name"
                                label="First Name"
                                value={values?.first_name}
                                onChange={(value: string) => setFieldValue("first_name", value)}
                                component={CustomInput}
                            />
                            <Field
                                name="last_name"
                                label="Last Name"
                                value={values?.last_name}
                                onChange={(value: string) => setFieldValue("last_name", value)}
                                component={CustomInput}
                            />
                        </div>
                        <Field
                            name="email"
                            label="Email"
                            disabled
                            value={values?.email}
                            onChange={(value: string) => setFieldValue("email", value)}
                            type="email" component={CustomInput}
                        />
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
                        <Field
                            name="address_line1"
                            label="Address Line 1"
                            value={values?.address_line1}
                            onChange={(value: string) => setFieldValue("address_line1", value)}
                            component={CustomInput}
                        />
                        <Field
                            name="address_line2"
                            label="Address Line 2"
                            value={values?.address_line2}
                            onChange={(value: string) => setFieldValue("address_line2", value)}
                            component={CustomInput}
                        />
                        {/* <Field
                            name="country"
                            label="Country"
                            value={values?.country}
                            onChange={(value: string) => setFieldValue("country", value)}
                            component={CustomInput}
                        /> */}
                        <Field
                            name="province"
                            label="Province"
                            value={values?.province}
                            onChange={(value: string) => setFieldValue("province", value)}
                            component={CustomInput}
                        />
                        <Field
                            name="city"
                            label="City"
                            value={values?.city}
                            onChange={(value: string) => setFieldValue("city", value)}
                            component={CustomInput}
                        />
                        <Field
                            name="zip"
                            label="ZIP Code"
                            value={values?.zip}
                            onChange={(value: string) => setFieldValue("zip", value)}
                            component={CustomInput}
                        />
                        <Field
                            name="status"
                            label="Status"
                            placeholder='Status'
                            value={values?.status}
                            options={Object.entries(UserStatus).map(([type, value]) => ({
                                title: type,
                                value: value,
                            }))}
                            onChange={(value: string) => {
                                return setFieldValue("status", value);
                            }}
                            component={CustomSelect}
                        />
                    </ModalBody>

                    <ModalFooter className='!py-4 !px-6'>
                        <Button color="danger" variant="solid" onClick={handleDialogClose}>
                            Close
                        </Button>
                        <Button color="primary" variant="solid" type="submit">
                            {reseller?.id ? "Update" : "Add"}
                        </Button>
                    </ModalFooter>
                </Form>
            )}
        </Formik>
    );
};

export default ResellerForm;
