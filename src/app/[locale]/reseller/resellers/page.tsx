'use client';

import { CustomSelect } from '@/FormikFields';
import { IFinishModel } from '@/models/finish';
import { ISizeModel } from '@/models/size';
import finishService from '@/services/finish-service';
import resellerService from '@/services/reseller-service';
import sizeService from '@/services/size-service';
import { convertlbhValue } from '@/utils/common-function';
import { HttpStatusCode } from '@/utils/enums';
import { Button, Card, CardBody } from '@heroui/react';
import { Field, Form, Formik } from 'formik';
import { useTranslations } from 'next-intl';
import React from 'react';

interface IFilter {
  size_id: string[];
  finish_id: string[];
}

const Resellers = () => {
  const t = useTranslations();

  const [sizes, setSizes] = React.useState<ISizeModel[] | []>([]);
  const [finishes, setFinishes] = React.useState<IFinishModel[] | []>([]);
  const [resellers, setResellers] = React.useState<any>([]);

  const initialState: IFilter = {
    size_id: [],
    finish_id: []
  };

  React.useEffect(() => {
    fetchSizes()
    fetchFinishes()
  }, []);

  const fetchSizes = async () => {
    await sizeService
      .getAllSizes(null)
      .then((response) => {
        if (response?.data?.statusCode === HttpStatusCode.Success) {
          setSizes(response?.data?.data);
        } else {
          setSizes([]);
        }
      });
  };

  const fetchFinishes = async () => {
    await finishService
      .getAllFinishes()
      .then((response) => {
        if (response?.data?.statusCode === HttpStatusCode.Success) {
          setFinishes(response?.data?.data);
        } else {
          setFinishes([]);
        }
      });
  };

  const getFilteredReseller = async (filter: IFilter) => {
    await resellerService
      .getSearchedResellers(
        filter?.size_id ? Number(filter?.size_id.join('')) : 0,
        filter?.finish_id ? Number(filter?.finish_id.join('')) : 0,
      )
      .then(response => {
        if (response?.data?.statusCode === HttpStatusCode.Success) {
          setResellers(response?.data?.data);
        } else {
          setResellers([]);
        }
      })
  };
  return (
    <div>
      <div className='flex justify-between items-center w-full mb-5'>
        <p className='text-2xl'>{t('sidebar_resellers')}</p>
      </div>

      <div className="bg-white rounded-xl p-4">
        <Formik
          initialValues={initialState}
          onSubmit={getFilteredReseller}
          enableReinitialize
          onReset={() => {
            getFilteredReseller(initialState);
          }}
        >
          {(props) => {
            const { values, setFieldValue, handleSubmit, resetForm } = props;
            return (
              <Form onSubmit={handleSubmit} noValidate className='flex items-end mb-5 gap-4 w-full max-[1300px]:flex-wrap'>
                <Field
                  label={t('select_size')}
                  placeholder={t('select_size')}
                  name="size_id"
                  value={values?.size_id}
                  options={sizes.map((size) => ({
                    title: convertlbhValue(size.length, size.width, size.height),
                    value: size.id,
                  }))}
                  component={CustomSelect}
                  onChange={(value: string) => setFieldValue('size_id', value)}
                  className="form-input w-[250px]"
                />
                <Field
                  label={t('select_finish')}
                  placeholder={t('select_finish')}
                  name="finish_id"
                  value={values?.finish_id}
                  options={finishes.map((finish) => ({
                    title: finish.name,
                    value: finish.id,
                  }))}
                  component={CustomSelect}
                  onChange={(value: string) => setFieldValue('finish_id', value)}
                  className="form-input w-[250px]"
                />
                <Button
                  className='text-black'
                  variant="solid"
                  color='primary'
                  type="submit"
                >
                  {t('search')}
                </Button>
                <Button
                  className='text-black'
                  variant="bordered"
                  color='primary'
                  type="reset"
                  onClick={() => {
                    resetForm();
                  }}
                >
                  {t('clear')}
                </Button>
              </Form>
            );
          }}
        </Formik>
      </div>

      <div className='grid grid-cols-12 gap-6 md:gap-4 justify-center p-4'>
        {resellers.length > 0 && (
          resellers?.map((reseller: any) => (
            <div className="col-span-6 md:col-span-4">
              <Card
                isBlurred
                className="border-none bg-white/80 dark:bg-default-100/50 w-full mt-4"
                shadow="md"
              >
                <CardBody>
                  <div className="">
                    
                    <div className="flex gap-3">
                      <label className="text-md font-medium text-gray-600">{t('first_name')}</label>
                      <p className="text-gray-900">{reseller?.first_name || 'N/A'}</p>
                    </div>
                    <div className="flex gap-3">
                      <label className="text-md font-medium text-gray-600">{t('last_name')}</label>
                      <p className="text-gray-900">{reseller?.last_name || 'N/A'}</p>
                    </div>
                    <div className="flex gap-3">
                      <label className="text-md font-medium text-gray-600">{t('email')}</label>
                      <p className="text-gray-900 break-all">{reseller?.email || 'N/A'}</p>
                    </div>
                    <div className="flex gap-3">
                      <label className="text-md font-medium text-gray-600">{t('phone')}</label>
                      <p className="text-gray-900 break-all">{`+${reseller?.country_code} ${reseller?.phone_number}` || 'N/A'}</p>
                    </div>
                    <div className="flex gap-3">
                      <label className="text-md font-medium text-gray-600">{t('form_address1_label')}</label>
                      <p className="text-gray-900">{reseller?.address_line1 || 'N/A'}</p>
                    </div>
                    <div className="flex gap-3">
                      <label className="text-md font-medium text-gray-600">{t('form_address2_label')}</label>
                      <p className="text-gray-900">{reseller?.address_line2 || 'N/A'}</p>
                    </div>

                    <div className="flex gap-3">
                      <label className="text-md font-medium text-gray-600">{t('form_province_label')}</label>
                      <p className="text-gray-900">{reseller?.province || 'N/A'}</p>
                    </div>
                    <div className="flex gap-3">
                      <label className="text-md font-medium text-gray-600">{t('form_city_label')}</label>
                      <p className="text-gray-900">{reseller?.city || 'N/A'}</p>
                    </div>

                    <div className="flex gap-3">
                      <label className="text-md font-medium text-gray-600">{t('form_country_label')}</label>
                      <p className="text-gray-900">{reseller?.country || 'N/A'}</p>
                    </div>
                    <div className="flex gap-3">
                      <label className="text-md font-medium text-gray-600">{t('form_zip_label')}</label>
                      <p className="text-gray-900">{reseller?.zip_code || 'N/A'}</p>
                    </div>
                  </div>
                </CardBody>
              </Card>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Resellers