'use client';

import CustomTable from '@/components/CustomTable'
import { CustomInput } from '@/FormikFields';
import { IColumn, Pagination } from '@/models/base-type';
import { IOrderModel } from '@/models/order';
import orderService from '@/services/order-service';
import { PAGINATION } from '@/utils/constant';
import { DateTimeToDate_String } from '@/utils/dateFormat';
import { HttpStatusCode } from '@/utils/enums';
import { Button } from '@heroui/react';
import { Field, Form, Formik } from 'formik';
import { debounce } from 'lodash';
import React from 'react'

interface IFilter {
  search: string;
}

interface IOrderTableRow {
  id?: number;
  index: number;
  order_number?: string;
  sub_total?: number | string;
  discount?: number | string;
  total?: number | string;
  status?: string;
  payment_status?: string;
  grace_period?: number | string;
  createdAt?: string;
}

const Orders = () => {
  const pageRef = React.useRef<Pagination>(PAGINATION);
  const formRef = React.useRef<any>(null);

  const [resellerOrders, setResellerOrders] = React.useState<IOrderTableRow[]>([]);

  const initialState: IFilter = {
    search: '',
  };

  const columns: Array<IColumn> = React.useMemo(
    () => [
      {
        name: 'No.',
        data: 'index',
      },
      {
        name: 'Order Number',
        data: 'order_number',
      },
      {
        name: 'Date',
        data: 'createdAt',
      },
      {
        name: 'Sub Total',
        data: 'sub_total',
      },
      {
        name: 'Discount',
        data: 'discount',
      },
      {
        name: 'Total',
        data: 'total',
      },
      {
        name: 'Status',
        data: 'status',
      },
      {
        name: 'Payment Status',
        data: 'payment_status',
      },
      {
        name: 'Grace Period',
        data: 'grace_period',
      },
    ],
    [],
  );

  React.useEffect(() => {
    (async function fetchAllResellerOrders() {
      getAllResellerOrders(formRef.current?.values || initialState);
    })();
    return () => {
      setResellerOrders([]);
    };
  }, []);

  const getAllResellerOrders = async (filter: IFilter) => {
    await orderService
      .getAllResellerOrders()
      .then((response) => {
        if(response?.data?.statusCode === HttpStatusCode.Success) {
          const mapResponseToColumns = (res: IOrderModel, index: number) => {
            return {
              id: res.id,
              index: index + 1,
              order_number: res?.order_number ?? '',
              sub_total: res?.sub_total ?? '',
              discount: res?.discount ?? '',
              total: res?.total ?? '',
              status: res?.status ?? '',
              payment_status: res?.payment_status ?? '',
              grace_period: res?.grace_period ?? '-',
              createdAt: res?.createdAt ? DateTimeToDate_String(res?.createdAt) : ``,
            };
          };

          const customResponse = response?.data?.data.map(mapResponseToColumns);
          setResellerOrders(customResponse);
        }
      })
      .catch((error: Error) => console.log(error?.message));
  };

  const debouncedResults = React.useMemo(() => {
    return debounce(getAllResellerOrders, 300);
  }, []);

  React.useEffect(() => {
    return () => {
      debouncedResults.cancel();
    };
  });

  return (
    <div>
      <div className='flex justify-between items-center w-full mb-5'>
        <p className='text-2xl'>Orders</p>
      </div>

      <div className="bg-white rounded-xl p-4">
      <Formik
        initialValues={initialState}
        onSubmit={(data) => {
          formRef.current = { values: data };
          getAllResellerOrders(data);
        }}
        enableReinitialize
        onReset={() => {
          formRef.current = { values: null };
          getAllResellerOrders(initialState);
        }}
      >
        {(props) => {
          const { values, setFieldValue, handleSubmit, resetForm } = props;
          return (
            <Form onSubmit={handleSubmit} noValidate className='flex items-end mb-5 gap-4 w-full max-[1300px]:flex-wrap'>
              <Field
                label="Search"
                placeholder="Search"
                type="text"
                name="search"
                value={values?.search}
                component={CustomInput}
                onChange={(value: string) => {
                  setFieldValue('search', value)
                  const values = formRef.current?.values
                    ? formRef.current.values
                    : initialState;
                  formRef.current = {
                    values: { ...values, search: value },
                  };
                  debouncedResults(formRef.current?.values);
                }}
                className="form-input w-[300px]"
              />
              <Button
                className='text-black'
                variant="solid"
                color='primary'
                type="reset"
                onClick={() => {
                  resetForm();
                }}
              >
                Clear
              </Button>
            </Form>
          );
        }}
      </Formik>
        <CustomTable
          columns={columns}
          data={resellerOrders}
          pageRef={pageRef}
          formRef={formRef}
        />
      </div>
    </div>
  )
}

export default Orders