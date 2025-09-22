// 'use client';

// import React from 'react';
// import { useTranslations } from 'next-intl';
// import { Field, Form, Formik } from 'formik';
// import * as Yup from 'yup';
// import { Button, Link } from '@heroui/react';
// import { CustomInput, CustomPhoneNumberInput } from '@/FormikFields';
// import { FaAngleLeft } from "react-icons/fa6";
// import { useParams, useRouter } from 'next/navigation';
// import { convertPhoneNumberValue } from '@/utils/common-function';

// export default function Page() {
//     const router = useRouter();
//     const params = useParams();
//     const locale = (params && (params as any).locale) || (typeof window !== 'undefined' ? window.location.pathname.split('/')[1] : 'en');

//     const t = useTranslations();
//     const [selected, setSelected] = React.useState<React.Key>("login");
//     const [signupStep, setSignupStep] = React.useState<number>(1);

//     const loginState = {
//         email: '',
//         password: ''
//     };

//     const signupState = {
//         first_name: '',
//         last_name: '',
//         email: '',
//         phone: '',
//         password: '',
//         confirm_password: '',
//         address1: '',
//         address2: '',
//         country: '',
//         province: '',
//         city: '',
//         zip: '',
//     };

//     const loginSchema = Yup.object({
//         email: Yup.string().email(t('validation_invalid_email')).required(t('validation_required')),
//         password: Yup.string().min(6, t('validation_min', { min: 6 })).required(t('validation_required')),
//     });

//     const signupSchemaStep1 = Yup.object({
//         first_name: Yup.string().required(t('validation_required')),
//         last_name: Yup.string().required(t('validation_required')),
//         email: Yup.string().email(t('validation_invalid_email')).required(t('validation_required')),
//         phone: Yup.string().nullable(),
//         password: Yup.string().min(6, t('validation_min', { min: 6 })).required(t('validation_required')),
//         confirm_password: Yup.string()
//             .oneOf([Yup.ref('password')], t('validation_passwords_match'))
//             .required(t('validation_required')),
//     });

//     const signupSchemaStep2 = Yup.object({
//         address1: Yup.string().required(t('validation_required')),
//         address2: Yup.string().required(t('validation_required')),
//         country: Yup.string().required(t('validation_required')),
//         province: Yup.string().required(t('validation_required')),
//         city: Yup.string().required(t('validation_required')),
//         zip: Yup.string().required(t('validation_required')),
//     });

//     const handleSignIn = async (values: any) => {
//         console.log("🚀 ~ handleSignIn ~ values:", values)
//         router.push(`/${locale}/reseller/dashboard`);
//     }

//     const handleSignUp = async (values: any) => {
//         console.log("🚀 ~ handleSignUp ~ values:", values)

//         const payload = {
//             ...values,
//             phone: convertPhoneNumberValue(values?.mobile, values?.country_code)
//         };
//         delete payload.mobile;
//         delete payload.confirm_password;

//         console.log("🚀 ~ handleSignUp ~ payload:", payload)
//     }

//     const yupToFormErrors = (err: any) => {
//         const errors: Record<string, string> = {};
//         if (err && err.inner && Array.isArray(err.inner)) {
//             err.inner.forEach((e: any) => {
//                 if (e.path && !errors[e.path]) errors[e.path] = e.message;
//             });
//         } else if (err && err.path) {
//             errors[err.path] = err.message;
//         }
//         return errors;
//     };

//     return (
//         <div className="flex items-center justify-center w-full h-[calc(100vh-65px)] bg-[linear-gradient(135deg,#8DC84B,#ffffff)]">
//             <div className={`flex flex-1 ${selected === 'login' ? "max-w-4xl" : "max-w-6xl"} shadow-lg rounded-[20px] ${selected === 'login' ? "h-[450px]" : "h-[550px]"} bg-white`}>
//                 <div>
//                     <img
//                         src="/hero-img.jpeg"
//                         alt="Dima Handle Eco"
//                         className='w-full h-full object-cover rounded-ss-[20px] rounded-es-[20px]'
//                     />
//                 </div>

//                 <div className={`flex flex-col max-w-full ${selected === 'login' ? "w-[450px]" : "w-[650px]"} h-auto items-center justify-center p-6 relative`}>
//                     <div className='absolute top-6 left-6 cursor-pointer text-2xl text-gray-600' onClick={() => router.push(`/${locale}`)}>
//                         <FaAngleLeft />
//                     </div>
//                     <div className='font-poppins mb-5'>
//                         <h2>dima handle</h2>
//                         <p className='text-text-secondary text-[8px]'>THE ART OF STAINLESS & PVD FINISHES</p>
//                     </div>
//                     {selected === "login" ? (
//                         <div className='w-full mx-auto'>
//                             <Formik
//                                 initialValues={loginState}
//                                 validationSchema={loginSchema}
//                                 enableReinitialize
//                                 onSubmit={handleSignIn}
//                             >
//                                 {({ handleSubmit, values, setFieldValue, isSubmitting, errors, touched }) => (
//                                     <Form onSubmit={handleSubmit} className="max-w-md space-y-4">
//                                         <h3 className="text-center">{t('form_login_button')}</h3>
//                                         <div className='mb-3'>
//                                             <Field
//                                                 name="email"
//                                                 type="email"
//                                                 label={t('form_email_label', { defaultValue: 'Email' })}
//                                                 placeholder={t('form_email_label', { defaultValue: 'Email' })}
//                                                 value={values.email}
//                                                 onChange={(value: string) => setFieldValue("email", value)}
//                                                 component={CustomInput}
//                                             />
//                                         </div>
//                                         <div>
//                                             <Field
//                                                 name="password"
//                                                 type="password"
//                                                 isRequired
//                                                 label={t('form_password_label', { defaultValue: 'Password' })}
//                                                 placeholder={t('form_password_label', { defaultValue: 'Password' })}
//                                                 value={values.password}
//                                                 onChange={(value: string) => setFieldValue("password", value)}
//                                                 component={CustomInput}
//                                             />
//                                         </div>
//                                         <div>
//                                             <Button type="submit" variant="solid" disabled={isSubmitting} className="bg-gradient-primary w-full font-semibold">
//                                                 {t('form_login_button', { defaultValue: 'Login' })}
//                                             </Button>
//                                         </div>
//                                         <p className="text-center text-small">
//                                             {t('form_signup_switch', { defaultValue: 'Need to create an account' })}?{" "}
//                                             <Link size="sm" className='cursor-pointer' onPress={() => setSelected("sign-up")}>
//                                                 {t('form_signup_button', { defaultValue: 'Sign up' })}
//                                             </Link>
//                                         </p>
//                                     </Form>
//                                 )}
//                             </Formik>
//                         </div>
//                     ) : (
//                         <div className='w-full mx-auto'>
//                             <Formik
//                                 initialValues={signupState}
//                                 enableReinitialize
//                                 onSubmit={async (values, { setSubmitting, setErrors }) => {
//                                     setSubmitting(true);
//                                     try {
//                                         if (signupStep === 1) {
//                                             // validate step 1
//                                             // await signupSchemaStep1.validate(values, { abortEarly: false });
//                                             setErrors({});
//                                             setSignupStep(2);
//                                             setSubmitting(false);
//                                             return;
//                                         } else {
//                                             // validate step 2
//                                             await signupSchemaStep2.validate(values, { abortEarly: false });
//                                             // final submit
//                                             await handleSignUp(values);
//                                             setSubmitting(false);
//                                             return;
//                                         }
//                                     } catch (err) {
//                                         const formErrors = yupToFormErrors(err);
//                                         setErrors(formErrors);
//                                         setSubmitting(false);
//                                         return;
//                                     }
//                                 }}
//                             >
//                                 {({ handleSubmit, values, setFieldValue, isSubmitting, errors, setErrors }) => {
//                                     return (
//                                         <Form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
//                                             <h3 className="text-center">{t('form_signup_button')}</h3>
//                                             {signupStep === 1 ? (
//                                                 <>
//                                                     <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3">
//                                                         <div>
//                                                             <Field
//                                                                 name="first_name"
//                                                                 label={t('form_firstname_label', { defaultValue: 'First name' })}
//                                                                 placeholder={t('form_firstname_label', { defaultValue: 'First name' })}
//                                                                 value={values.first_name}
//                                                                 onChange={(value: string) => setFieldValue("first_name", value)}
//                                                                 component={CustomInput}
//                                                             />
//                                                         </div>
//                                                         <div>
//                                                             <Field
//                                                                 name="last_name"
//                                                                 label={t('form_lastname_label', { defaultValue: 'Last Name' })}
//                                                                 placeholder={t('form_lastname_label', { defaultValue: 'Last Name' })}
//                                                                 value={values.last_name}
//                                                                 onChange={(value: string) => setFieldValue("last_name", value)}
//                                                                 component={CustomInput}
//                                                             />
//                                                         </div>
//                                                         <div>
//                                                             <Field
//                                                                 name="email"
//                                                                 type="email"
//                                                                 label={t('form_email_label', { defaultValue: 'Email' })}
//                                                                 placeholder={t('form_email_label', { defaultValue: 'Email' })}
//                                                                 value={values.email}
//                                                                 onChange={(value: string) => setFieldValue('email', value)}
//                                                                 component={CustomInput}
//                                                             />
//                                                         </div>
//                                                         <div>
//                                                             <Field
//                                                                 country={'in'}
//                                                                 type="tel"
//                                                                 name='phone'
//                                                                 label={t('form_phone_label', { defaultValue: 'Phone' })}
//                                                                 placeholder={t('form_phone_label', { defaultValue: 'Phone' })}
//                                                                 inputProps={{
//                                                                     name: 'phone',
//                                                                     required: true,
//                                                                     autoFocus: true,
//                                                                 }}
//                                                                 countryCodeEditable={false}
//                                                                 value={values?.phone}
//                                                                 onChange={(value: string, country: any, e: any, formattedValue: any) => {
//                                                                     setFieldValue('country_code', country?.dialCode || '');
//                                                                     setFieldValue('mobile', formattedValue);
//                                                                     setFieldValue('phone', value);
//                                                                 }}
//                                                                 component={CustomPhoneNumberInput}
//                                                             />
//                                                         </div>
//                                                         <div>
//                                                             <Field
//                                                                 name="password"
//                                                                 type="password"
//                                                                 label={t('form_password_label', { defaultValue: 'Password' })}
//                                                                 placeholder={t('form_password_label', { defaultValue: 'Password' })}
//                                                                 value={values.password}
//                                                                 onChange={(value: string) => setFieldValue('password', value)}
//                                                                 component={CustomInput}
//                                                             />
//                                                         </div>
//                                                         <div>
//                                                             <Field
//                                                                 name="confirm_password"
//                                                                 type="password"
//                                                                 label={t('form_confirm_password_label', { defaultValue: 'Confirm password' })}
//                                                                 placeholder={t('form_confirm_password_label', { defaultValue: 'Confirm password' })}
//                                                                 value={values.confirm_password}
//                                                                 onChange={(value: string) => setFieldValue('confirm_password', value)}
//                                                                 component={CustomInput}
//                                                             />
//                                                         </div>

//                                                     </div>

//                                                     <div className="flex gap-3">
//                                                         <Button
//                                                             type="submit"
//                                                             variant="solid"
//                                                             disabled={isSubmitting}
//                                                             className="bg-gradient-primary w-full font-semibold"
//                                                         >
//                                                             {t('form_next_button', { defaultValue: 'Next' })}
//                                                         </Button>
//                                                     </div>

//                                                     <p className="text-center text-sm">
//                                                         {t('form_login_switch', { defaultValue: 'Already have an account' })}?{" "}
//                                                         <Link size="sm" className="cursor-pointer" onPress={() => setSelected("login")}>
//                                                             {t('form_login_button', { defaultValue: 'Login' })}
//                                                         </Link>
//                                                     </p>
//                                                 </>
//                                             ) : (
//                                                 <>
//                                                     <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3">
//                                                         <div>
//                                                             <Field
//                                                                 name="address1"
//                                                                 label={t('form_address1_label', { defaultValue: 'Address Line 1' })}
//                                                                 placeholder={t('form_address1_label', { defaultValue: 'Address Line 1' })}
//                                                                 value={values.address1}
//                                                                 onChange={(value: string) => setFieldValue('address1', value)}
//                                                                 component={CustomInput}
//                                                             />
//                                                         </div>
//                                                         <div>
//                                                             <Field
//                                                                 name="address2"
//                                                                 label={t('form_address2_label', { defaultValue: 'Address Line 2' })}
//                                                                 placeholder={t('form_address2_label', { defaultValue: 'Address Line 2' })}
//                                                                 value={values.address2}
//                                                                 onChange={(value: string) => setFieldValue('address2', value)}
//                                                                 component={CustomInput}
//                                                             />
//                                                         </div>

//                                                         <div>
//                                                             <Field
//                                                                 name="country"
//                                                                 label={t('form_country_label', { defaultValue: 'Country' })}
//                                                                 placeholder={t('form_country_label', { defaultValue: 'Country' })}
//                                                                 value={values.country}
//                                                                 onChange={(value: string) => setFieldValue('country', value)}
//                                                                 component={CustomInput}
//                                                             />
//                                                         </div>
//                                                         <div>
//                                                             <Field
//                                                                 name="province"
//                                                                 label={t('form_province_label', { defaultValue: 'Province/State' })}
//                                                                 placeholder={t('form_province_label', { defaultValue: 'Province/State' })}
//                                                                 value={values.province}
//                                                                 onChange={(value: string) => setFieldValue('province', value)}
//                                                                 component={CustomInput}
//                                                             />
//                                                         </div>
//                                                         <div>
//                                                             <Field
//                                                                 name="city"
//                                                                 label={t('form_city_label', { defaultValue: 'City' })}
//                                                                 placeholder={t('form_city_label', { defaultValue: 'City' })}
//                                                                 value={values.city}
//                                                                 onChange={(value: string) => setFieldValue('city', value)}
//                                                                 component={CustomInput}
//                                                             />
//                                                         </div>
//                                                         <div>
//                                                             <Field
//                                                                 name="zip"
//                                                                 label={t('form_zip_label', { defaultValue: 'ZIP/Postal' })}
//                                                                 placeholder={t('form_zip_label', { defaultValue: 'ZIP/Postal' })}
//                                                                 value={values.zip}
//                                                                 onChange={(value: string) => setFieldValue('zip', value)}
//                                                                 component={CustomInput}
//                                                             />
//                                                         </div>
//                                                     </div>

//                                                     <div className="flex gap-3">
//                                                         <Button
//                                                             type="submit"
//                                                             variant="solid"
//                                                             disabled={isSubmitting}
//                                                             className="bg-gradient-primary w-full font-semibold"
//                                                         >
//                                                             {t('form_signup_button', { defaultValue: 'Sign up' })}
//                                                         </Button>
//                                                     </div>
//                                                 </>
//                                             )}
//                                         </Form>
//                                     )
//                                 }}
//                             </Formik>
//                         </div>
//                     )}
//                 </div>
//             </div>
//         </div>
//     );
// }