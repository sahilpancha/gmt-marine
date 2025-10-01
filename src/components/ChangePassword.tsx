import { CustomInput } from '@/FormikFields'
import authService from '@/services/auth-service'
import { HttpStatusCode } from '@/utils/enums'
import { Button } from '@heroui/react'
import { Field, Form, Formik } from 'formik'
import { useTranslations } from 'next-intl'
import React from 'react'
import toast from 'react-hot-toast'
import * as Yup from 'yup';

interface ChangePasswordProps {
    handleDialogClose: () => void;
}

const ChangePassword: React.FC<ChangePasswordProps> = ({ handleDialogClose }) => {
    const t = useTranslations();

    const initialValues = { old_password: '', new_password: '', confirm_password: '' };
    const schema = Yup.object({
        old_password: Yup.string().min(6, t('validation_min', { min: 6 })).required(t('validation_required')),
        new_password: Yup.string().min(6, t('validation_min', { min: 6 })).required(t('validation_required')),
        confirm_password: Yup.string().oneOf([Yup.ref('new_password')], t('validation_passwords_match')).required(t('validation_required')),
    });

    const handleChangePassword = async (values: any) => {
        await authService
            .changePassword(values)
            .then((response) => {
                if (response?.data?.statusCode === HttpStatusCode.Success) {
                    toast.success(response?.data?.message)
                    handleDialogClose();
                }
            });
    };
  return (
      <div className="w-full max-w-md mx-auto p-4">
          <Formik initialValues={initialValues} validationSchema={schema} onSubmit={handleChangePassword}>
              {({ handleSubmit, values, setFieldValue, isSubmitting }) => (
                  <Form onSubmit={handleSubmit} className="space-y-4">
                      <div>
                          <Field
                              name="old_password"
                              type="password"
                              label={t('form_old_password_label', { defaultValue: 'Old Password' })}
                              placeholder={t('form_old_password_label', { defaultValue: 'Old Password' })}
                              value={values.old_password}
                              onChange={(v: any) => setFieldValue('old_password', v)}
                              component={CustomInput}
                          />
                      </div>
                      <div>
                          <Field
                              name="new_password"
                              type="password"
                              label={t('form_new_password_label', { defaultValue: 'New Password' })}
                              placeholder={t('form_new_password_label', { defaultValue: 'New Password' })}
                              value={values.new_password}
                              onChange={(v: any) => setFieldValue('new_password', v)}
                              component={CustomInput}
                          />
                      </div>
                      <div>
                          <Field
                              name="confirm_password"
                              type="password"
                              label={t('form_confirm_password_label', { defaultValue: 'Confirm Password' })}
                              placeholder={t('form_confirm_password_label', { defaultValue: 'Confirm Password' })}
                              value={values.confirm_password}
                              onChange={(v: any) => setFieldValue('confirm_password', v)}
                              component={CustomInput}
                          />
                      </div>

                      <div>
                          <Button type="submit" variant="solid" disabled={isSubmitting} className="bg-gradient-primary w-full font-semibold">
                              {t('form_submit_btn', { defaultValue: 'Submit' })}
                          </Button>
                      </div>
                  </Form>
              )}
          </Formik>
      </div>
  )
}

export default ChangePassword