'use client'
import React from 'react';
import { Field, Form, Formik, FormikProps } from 'formik';
import { debounce } from 'lodash';
import { DateToLocalDateString } from '@/utils/dateFormat';
import dashboardService from '@/services/dashboard-service';
import { CustomDatePicker } from '@/FormikFields';
import { Button } from '@heroui/react';
import PieChart from '@/components/PieChart';
import { useTranslations } from 'next-intl';

interface IDashboardFilter {
  start_date: string | Date;
  end_date: string | Date;
}

interface IDashboardTiles {
  total_astrologers?: number;
  total_customers?: number;
  total_astrologers_earning?: number;
  total_call_earning?: number;
  total_chat_earning?: number;
  total_call_duration?: number;
  total_chat_duration?: number;
  total_consultations?: number;
  graph_data?: {
    earnings_by_type?: Record<string, number>;
    consultation_count_by_type?: Record<string, number>;
    consultation_duration_by_type?: Record<string, number>;
  };
}

const staticDashboardData: IDashboardTiles = {
  total_astrologers: 25,
  total_customers: 180,
  total_astrologers_earning: 152000,
  total_call_earning: 78000,
  // total_chat_earning: 74000,
  // total_call_duration: 4250,
  // total_chat_duration: 3900,
  // total_consultations: 1100,
  graph_data: {
    earnings_by_type: {
      "Voice Sessions": 78000,
      "Chat Sessions": 74000,
      "Other": 5000,
    },
    consultation_count_by_type: {
      "Voice": 620,
      "Chat": 450,
      "Other": 30,
    },
    consultation_duration_by_type: {
      "Voice (min)": 4250,
      "Chat (min)": 3900,
      "Other (min)": 450,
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

  const earnings_by_type_piedata =
    dashboardTiles?.graph_data?.earnings_by_type &&
    Object.entries(dashboardTiles.graph_data.earnings_by_type).map(([key, value]) => ({
      name: key,
      value,
    }));

  const consultation_count_by_type_piedata =
    dashboardTiles?.graph_data?.consultation_count_by_type &&
    Object.entries(dashboardTiles.graph_data.consultation_count_by_type).map(([key, value]) => ({
      name: key,
      value,
    }));

  const consultation_duration_by_type_piedata =
    dashboardTiles?.graph_data?.consultation_duration_by_type &&
    Object.entries(dashboardTiles.graph_data.consultation_duration_by_type).map(([key, value]) => ({
      name: key,
      value,
    }));

  return (
    <section>
      <div className="flex justify-between items-center mb-2">
        <p className="text-2xl font-semibold">{t('sidebar_dashboard')}</p>

        {/* <Formik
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
        </Formik> */}
      </div>

      {/* Dashboard Summary Tiles */}
      <div className="grid grid-cols-4 gap-6 mb-5">
        {[
          { label: 'Total Orders', value: dashboardTiles?.total_astrologers },
          { label: 'Completed Orders', value: dashboardTiles?.total_customers },
          { label: 'Pending Orders', value: dashboardTiles?.total_astrologers_earning },
          { label: 'Total Completed Payment', value: dashboardTiles?.total_call_earning },
          // { label: 'Total Chat Earning', value: dashboardTiles?.total_chat_earning },
          // { label: 'Total Voice Session Duration (min)', value: dashboardTiles?.total_call_duration },
          // { label: 'Total Chat Session Duration (min)', value: dashboardTiles?.total_chat_duration },
          // { label: 'Total Completed Consultations', value: dashboardTiles?.total_consultations },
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
          <PieChart data={earnings_by_type_piedata || []} subtext="" text="Earnings" />
        </div>
        <div className="w-1/3 border p-5 bg-white rounded-2xl">
          <PieChart data={consultation_count_by_type_piedata || []} subtext="" text="Consultation Count" />
        </div>
        <div className="w-1/3 border p-5 bg-white rounded-2xl">
          <PieChart data={consultation_duration_by_type_piedata || []} subtext="" text="Consultation Duration" />
        </div>
      </div>
    </section>
  );
};

export default AdminDashboard;
