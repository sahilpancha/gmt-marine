'use client'

import PieChart from '@/components/PieChart';
import { FormikProps } from 'formik';
import { debounce } from 'lodash';
import { useTranslations } from 'next-intl';
import React from 'react';

interface IDashboardFilter {
  start_date: string | Date;
  end_date: string | Date;
}

interface IDashboardTiles {
  total_orders?: number;
  completed_orders?: number;
  total_pending_orders?: number;
  total_completed_orders?: number;
  graph_data?: {
    orders?: Record<string, number>;
    payments?: Record<string, number>;
    users?: Record<string, number>;
  };
}

const staticDashboardData: IDashboardTiles = {
  total_orders: 25,
  completed_orders: 180,
  total_pending_orders: 152000,
  total_completed_orders: 78000,
  graph_data: {
    orders: {
      "pending_orders": 78000,
      "completed_orders": 74000,
      "shipped_orders": 5000,
    },
    payments: {
      "unpaid": 620,
      "paid": 450,
    },
    users: {
      "active": 620,
      "inactive": 450,
      "deleted": 4,
    },
  },
};

const AdminDashboard: React.FC = () => {
  const t = useTranslations();
  const formRef = React.useRef<FormikProps<IDashboardFilter> | null>(null);
  const [dashboardTiles, setDashboardTiles] = React.useState<IDashboardTiles | null>(null);

  const initialState: IDashboardFilter = {
    start_date: '',
    end_date: '',
  };

  React.useEffect(() => {
    (async () => {
      await getDashboard(formRef.current?.values || initialState);
    })();
  }, []);

  const getDashboard = async (filter: IDashboardFilter) => {
    try {
      // const response = await dashboardService.getAllDashboardTiles(
      //   filter?.start_date ? DateToLocalDateString(filter?.start_date) : '',
      //   filter?.end_date ? DateToLocalDateString(filter?.end_date) : ''
      // );

      // if (response?.data?.status) {
      setDashboardTiles(staticDashboardData);
      // }
    } catch (error: any) {
      console.error('Dashboard Fetch Error:', error?.message);
    }
  };

  const debouncedResults = React.useMemo(() => debounce(getDashboard, 300), []);

  React.useEffect(() => {
    return () => {
      debouncedResults.cancel();
    };
  }, [debouncedResults]);

  const orders_piedata =
    dashboardTiles?.graph_data?.orders &&
    Object.entries(dashboardTiles.graph_data.orders).map(([key, value]) => ({
      name: t(key),
      value,
    }));

  const payments_piedata =
    dashboardTiles?.graph_data?.payments &&
    Object.entries(dashboardTiles.graph_data.payments).map(([key, value]) => ({
      name: t(key),
      value,
    }));

  const users_piedata =
    dashboardTiles?.graph_data?.users &&
    Object.entries(dashboardTiles.graph_data.users).map(([key, value]) => ({
      name: t(key),
      value,
    }));

  return (
    <>
      <div className='flex justify-between items-center w-full mb-5'>
        <p className='text-2xl'>{t('sidebar_dashboard')}</p>
        {/* <div className='flex justify-between items-center gap-4'>
          <Formik
            initialValues={initialState}
            onSubmit={(data) => {
              formRef.current = { values: data } as any;
              getDashboard(data);
            }}
            enableReinitialize
            onReset={() => {
              formRef.current = { values: initialState } as any;
              getDashboard(initialState);
            }}
          >
            {({ values, setFieldValue, handleSubmit, resetForm }) => (
              <Form
                onSubmit={handleSubmit}
                noValidate
                className="flex gap-4 relative flex-wrap"
              >
                <Field
                  // label="Select Date Range"
                  value={{ start: values?.start_date, end: values?.end_date }}
                  onChange={(value: any) => {
                    setFieldValue('start_date', value?.start);
                    setFieldValue('end_date', value?.end);

                    const newValues = {
                      ...(formRef.current?.values || initialState),
                      start_date: value?.start,
                      end_date: value?.end,
                    };

                    formRef.current = { values: newValues } as any;
                    debouncedResults(newValues);
                  }}
                  component={CustomDatePicker}
                  className="w-[300px] h-[55px] white-background"
                />

                <Button
                  className="h-[50px] text-black"
                  variant="solid"
                  color="primary"
                  type="reset"
                  onClick={() => resetForm()}
                >
                  Clear
                </Button>
              </Form>
            )}
          </Formik>
        </div> */}
      </div>

      {/* Dashboard Summary Tiles */}
      <div className="grid grid-cols-4 gap-6 mb-5">
        {[
          { label: t('total_orders'), value: dashboardTiles?.total_orders },
          { label: t('completed_orders'), value: dashboardTiles?.completed_orders },
          { label: t('pending_orders'), value: dashboardTiles?.total_pending_orders },
          { label: t('total_completed_orders'), value: dashboardTiles?.total_completed_orders },
        ].map((item, idx) => (
          <div key={idx} className="border p-6 bg-white rounded-2xl">
            <div className="border-s-4 border-primary ps-4">
              <p>{item.label}</p>
              <h1 className="font-bold text-2xl">{item.value ?? '-'}</h1>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="flex w-full gap-6 my-6">
        <div className="w-1/3 border p-5 bg-white rounded-2xl">
          <PieChart data={payments_piedata || []} subtext="" text={t('payments')} />
        </div>
        <div className="w-1/3 border p-5 bg-white rounded-2xl">
          <PieChart data={orders_piedata || []} subtext="" text={t('sidebar_orders')} />
        </div>
        <div className="w-1/3 border p-5 bg-white rounded-2xl">
          <PieChart data={users_piedata || []} subtext="" text={t('users')} />
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;
