'use client';

import { CustomInput } from '@/FormikFields';
import { HttpStatusCode } from '@/utils/enums';
import authService from '@/services/auth-service';
import { adminLogin } from '@/store/slices/authSlice';
import { Button, Link } from '@heroui/react';
import { Field, Form, Formik } from 'formik';
import { useTranslations } from 'next-intl';
import { useParams } from 'next/navigation';
import { useRouter } from 'next13-progressbar';
import { useDispatch } from 'react-redux';
import * as Yup from 'yup';
import toast from 'react-hot-toast';

const Login = () => {
    const router = useRouter();
    const params = useParams();
    const locale = (params && (params as any).locale) || (typeof window !== 'undefined' ? window.location.pathname.split('/')[1] : 'en');
    const t = useTranslations();
    const dispatch = useDispatch();

    const initialValues = { email: '', password: '' };
    const schema = Yup.object({
        email: Yup.string().email(t('validation_invalid_email')).required(t('validation_required')),
        password: Yup.string().min(6, t('validation_min', { min: 6 })).required(t('validation_required')),
    });

    const handleSignIn = async (values: any) => {
        await authService
            .login(values)
            .then((response) => {
                if (response?.data?.statusCode === HttpStatusCode.Success) {
                    toast.success(response?.data?.message)
                    dispatch(adminLogin(response?.data?.data));
                    router.push(`/${locale}/admin/dashboard`);
                }
            });
    };

  return (
      <div className="flex items-center justify-center w-full h-[calc(100vh-65px)] bg-[linear-gradient(135deg,#8DC84B,#ffffff)]">
          <div className="flex flex-1 max-w-4xl shadow-lg rounded-[20px] h-[450px] bg-background">
              <div>
                  <img
                      src="/hero-img.jpeg"
                      alt="Dima Handle"
                      className="w-full h-full object-cover rounded-ss-[20px] rounded-es-[20px]"
                  />
              </div>

              <div className="flex flex-col max-w-full w-[450px] h-auto items-center justify-center p-6 relative">
                  <div className='font-poppins mb-5'>
                      <h2>dima handle</h2>
                      <p className='text-text-secondary text-[8px]'>THE ART OF STAINLESS & PVD FINISHES</p>
                  </div>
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
                              </Form>
                          )}
                      </Formik>
                  </div>
              </div>
          </div>
      </div>
  )
}

export default Login