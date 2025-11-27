'use client';

import CustomDialogue from '@/components/CustomDialogue';
import CustomTable, { ProductionOrderStatus } from '@/components/CustomTable';
import { CustomDatePicker, CustomInput, CustomSelect } from '@/FormikFields';
import { IColumn, Pagination } from '@/models/base-type';
import { IOrderModel } from '@/models/order';
import orderService from '@/services/order-service';
import finishService from '@/services/finish-service';
import sizeService from '@/services/size-service';
import { PAGINATION } from '@/utils/constant';
import { DateTimeToDate_String, DateToLocalDateString } from '@/utils/dateFormat';
import { Digits, HttpStatusCode, OrderPaymentType, OrderType } from '@/utils/enums';
import { Button, Card, CardBody, CardFooter, CardHeader, Chip, Select, SelectItem } from '@heroui/react';
import { Field, Form, Formik } from 'formik';
import { debounce } from 'lodash';
import { useTranslations } from 'next-intl';
import React from 'react';
import toast from 'react-hot-toast';
import OrderEditPage from './OrderEditPage';
import OrderDetailPage from './OrderDetailPage';
import OrderPrintPage from './OrderPrintPage';
import { Eye, Edit, Package, Calendar, DollarSign, CreditCard } from 'lucide-react';


interface IFilter {
  search: string;
  date: string;
  status: string;
  payment_status: string;
  confirmation_status?: string;
  period: string;
  finish_id: string;
  size_id: string;
}

export interface IOrderTableRow {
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
  order_items?: any[];
  user?: any;
}

const AdminOrders = () => {
  const totalCountRef = React.useRef(Digits.One);
  const pageRef = React.useRef<Pagination>(PAGINATION);
  const orderRef = React.useRef<IOrderTableRow>(null);
  const formRef = React.useRef<any>(null);

  const t = useTranslations();

  const [resellerOrders, setResellerOrders] = React.useState<IOrderTableRow[]>([]);
  const [finishes, setFinishes] = React.useState<any[]>([]);
  const [sizes, setSizes] = React.useState<any[]>([]);
  const [openDialog, setOpenDialog] = React.useState(false);
  const [openEdit, setOpenopenEdit] = React.useState(false);

  const handleDialogOpen = () => setOpenDialog(true);
  const handleDialogClose = () => setOpenDialog(false);

  const handleEditOpen = () => setOpenopenEdit(true);
  const handleEditClose = () => setOpenopenEdit(false);


  const initialState: IFilter = {
    search: '',
    date: '',
    status: '',
    payment_status: '',
    confirmation_status: 'confirmed',
    period: '',
    finish_id: '',
    size_id: ''
  };

  const columns: Array<IColumn> = React.useMemo(
    () => [
      {
        name: 'index',
        data: 'index',
      },
      {
        name: 'order_number',
        data: 'order_number',
      },
      {
        name: 'date',
        data: 'createdAt',
      },
      {
        name: 'sub_total',
        data: 'sub_total',
      },
      {
        name: 'discount',
        data: 'discount',
      },
      {
        name: 'total',
        data: 'total',
      },
      {
        name: 'productionStatusDropdown',
        data: 'productionStatusDropdown',
      },
      {
        name: 'actions',
        data: 'actions',
      },
    ],
    [],
  );

  React.useEffect(() => {
    (async function fetchAllResellerOrders() {
      const filterWithConfirmation = { ...(formRef.current?.values || initialState), confirmation_status: 'confirmed' };
      await getAllAdminOrders(filterWithConfirmation);
      await fetchFinishes();
      await fetchSizes();
    })();
    return () => {
      setResellerOrders([]);
    };
  }, []);

  const fetchFinishes = async () => {
    try {
      const response: any = await finishService.getAllFinishes();
      if (response?.data?.statusCode === HttpStatusCode.Success) {
        setFinishes(response?.data?.data || []);
      }
    } catch (error) {
      console.error('Error fetching finishes:', error);
    }
  };

  const fetchSizes = async () => {
    try {
      const response: any = await sizeService.getAllSizes({});
      if (response?.data?.statusCode === HttpStatusCode.Success) {
        setSizes(response?.data?.data || []);
      }
    } catch (error) {
      console.error('Error fetching sizes:', error);
    }
  };

  const getAllAdminOrders = async (filter: IFilter) => {

    await orderService
      .getAllAdminOrders(
        filter?.search ? filter?.search : '',
        filter?.date ? DateToLocalDateString(filter?.date) : '',
        filter?.status ? filter?.status : '',
        filter?.payment_status ? filter?.payment_status : '',
        filter?.period ? filter?.period : '',
        filter?.finish_id ? filter?.finish_id : '',
        filter?.size_id ? filter?.size_id : '',
        pageRef.current,
        filter?.confirmation_status ? filter?.confirmation_status : 'confirmed',
      )
      .then((response: any) => {
        if (response?.data?.statusCode === HttpStatusCode.Success) {
          totalCountRef.current = response?.data?.data?.total;
          const responseData = response?.data?.data?.rows;
          
          const mapResponseToInnerMap = (res: any) => {
            return {
              finish: res?.finish.name ?? '',
              pieces_per_box: res?.pieces_per_box ?? '',
              price_per_piece: res?.price_per_piece ?? '',
              quantity: res?.quantity ?? '',
              size: res?.size?.height ? `${res?.size?.length} x ${res?.size?.width} x ${res?.size?.height}` : `${res?.size?.length} x ${res?.size?.width}`,
              box_price: res?.unit_price ?? '',
              total_boxes_price: res?.total_price ?? '',
              product: res?.product?.name ?? '',
              primary_image: res?.product?.primary_image ?? '',
            };
          };

          const mapResponseToColumns = (res: IOrderModel, index: number) => {
            return {
              id: res.id,
              index: index + 1,
              order_number: res?.order_number ?? '',
              sub_total: res?.sub_total ?? '',
              discount: res?.discount ?? '',
              total: res?.total ?? '',
              status: res?.production_status ?? '',
              payment_status: res?.payment_status ?? '',
              grace_period: res?.grace_period ?? '-',
              createdAt: res?.createdAt ? DateTimeToDate_String(res?.createdAt) : ``,
              order_items: res?.order_items?.map(mapResponseToInnerMap),
              user: res?.user
            };
          };

          const customResponse = responseData.map(mapResponseToColumns);
          setResellerOrders(customResponse);
        }
      })
      .catch((error: Error) => console.log(error?.message));
  };

  const handleViewClick = (row: IOrderTableRow) => {
    console.log("🚀 ~ handleViewClick ~ row:", row)
    orderRef.current = row;
    handleDialogOpen();
  };


  const handleSetPageDetails = async (filter: IFilter, pageDetail: Pagination) => {
    pageRef.current = pageDetail;
    await getAllAdminOrders(filter || initialState);
  };

  const debouncedResults = React.useMemo(() => {
    return debounce(getAllAdminOrders, 300);
  }, []);

  React.useEffect(() => {
    return () => {
      debouncedResults.cancel();
    };
  });

  const handleProductionStatusChange = async (id: any, status: any) => {
    const response: any = await orderService.updateOrder(id, { production_status: status });
    if (response?.data.statusCode === HttpStatusCode.Success) {
      toast.success(response?.data?.message);
      await getAllAdminOrders({} as IFilter)
    }
  }

  const handlePaymentStatusChange = async (id: any, status: any) => {
    const response: any = await orderService.updateOrder(id, { payment_status: status });
    if (response?.data.statusCode === HttpStatusCode.Success) {
      toast.success(response?.data?.message);
      await getAllAdminOrders({} as IFilter)
    }
  }

  const handleEditClick = async (row: any) => {
    orderRef.current = row;
    handleEditOpen();
  }

  const refectch = async () => {
    handleEditClose();
    await getAllAdminOrders({} as IFilter)
  }

  return (
    <div>
      <div className='flex justify-between items-center w-full mb-5'>
        <p className='text-2xl'>{t('sidebar_orders')}</p>
      </div>

      <div className="bg-white rounded-xl p-4">
        <Formik
          initialValues={initialState}
          onSubmit={(data) => {
            const dataWithConfirmation = {...data, confirmation_status: 'confirmed'};
            formRef.current = { values: dataWithConfirmation };
            pageRef.current = { ...pageRef.current, page: Digits.One };
            getAllAdminOrders(dataWithConfirmation);
          }}
          enableReinitialize
          onReset={() => {
            formRef.current = { values: null };
            pageRef.current = { ...pageRef.current, page: Digits.One };
            getAllAdminOrders(initialState);
          }}
        >
          {(props) => {
            const { values, setFieldValue, handleSubmit, resetForm } = props;
            return (
              <Form onSubmit={handleSubmit} noValidate className='mb-5'>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-4'>
                  <Field
                    label={t('search')}
                    placeholder={t('search')}
                    type="text"
                    name="search"
                    value={values?.search}
                    component={CustomInput}
                    onChange={(value: string) => {
                      setFieldValue('search', value)
                      const values = formRef.current?.values
                        ? formRef.current.values
                        : initialState;
                      pageRef.current = { ...pageRef.current, page: Digits.One };
                      formRef.current = {
                        values: { ...values, search: value, confirmation_status: 'confirmed' },
                      };
                      debouncedResults(formRef.current?.values);
                    }}
                    className="form-input w-full"
                  />
                  <Field
                    label={t('date')}
                    name="status"
                    value={values?.date}
                    component={CustomDatePicker}
                    onChange={(value: string) => {
                      setFieldValue('date', value);
                      const values = formRef.current?.values
                        ? formRef.current.values
                        : initialState;
                      pageRef.current = { ...pageRef.current, page: Digits.One };
                      formRef.current = {
                        values: { ...values, date: value, confirmation_status: 'confirmed' },
                      };
                      debouncedResults(formRef.current?.values);
                    }}
                    className="form-input w-full"
                  />
                  <Field
                    label={t('select_status')}
                    placeholder={t('select_status')}
                    name="status"
                    value={values?.status}
                    options={Object.entries(OrderType).map(([type, value]) => ({
                      title: t(`${value}`),
                      value: value,
                    }))}
                    component={CustomSelect}
                    onChange={(value: string) => {
                      setFieldValue('status', value);
                      const values = formRef.current?.values
                        ? formRef.current.values
                        : initialState;
                      pageRef.current = { ...pageRef.current, page: Digits.One };
                      formRef.current = {
                        values: { ...values, status: value, confirmation_status: 'confirmed' },
                      };
                      debouncedResults(formRef.current?.values);
                    }}
                    className="form-input w-full"
                  />
                  <Field
                    label={t('select_payment_status')}
                    placeholder={t('select_payment_status')}
                    name="payment_status"
                    value={values?.payment_status}
                    options={Object.entries(OrderPaymentType).map(([type, value]) => ({
                      title: t(`${value}`),
                      value: value,
                    }))}
                    component={CustomSelect}
                    onChange={(value: string) => {
                      setFieldValue('payment_status', value);
                      const values = formRef.current?.values
                        ? formRef.current.values
                        : initialState;
                      pageRef.current = { ...pageRef.current, page: Digits.One };
                      formRef.current = {
                        values: { ...values, payment_status: value, confirmation_status: 'confirmed' },
                      };
                      debouncedResults(formRef.current?.values);
                    }}
                    className="form-input w-full"
                  />
                  <Field
                    label={t('select_period')}
                    placeholder={t('select_period')}
                    name="period"
                    value={values?.period}
                    options={[
                      { title: t('daily'), value: 'daily' },
                      { title: t('weekly'), value: 'weekly' },
                      { title: t('monthly'), value: 'monthly' },
                    ]}
                    component={CustomSelect}
                    onChange={(value: string) => {
                      setFieldValue('period', value);
                      const values = formRef.current?.values
                        ? formRef.current.values
                        : initialState;
                      pageRef.current = { ...pageRef.current, page: Digits.One };
                      formRef.current = {
                        values: { ...values, period: value, confirmation_status: 'confirmed' },
                      };
                      debouncedResults(formRef.current?.values);
                    }}
                    className="form-input w-full"
                  />
                  <Field
                    label={t('select_finish')}
                    placeholder={t('select_finish')}
                    name="finish_id"
                    value={values?.finish_id}
                    options={finishes.map((finish) => ({
                      title: finish.name,
                      value: finish.id.toString(),
                    }))}
                    component={CustomSelect}
                    onChange={(value: string) => {
                      setFieldValue('finish_id', value);
                      const values = formRef.current?.values
                        ? formRef.current.values
                        : initialState;
                      pageRef.current = { ...pageRef.current, page: Digits.One };
                      formRef.current = {
                        values: { ...values, finish_id: value, confirmation_status: 'confirmed' },
                      };
                      debouncedResults(formRef.current?.values);
                    }}
                    className="form-input w-full"
                  />
                  <Field
                    label={t('select_size')}
                    placeholder={t('select_size')}
                    name="size_id"
                    value={values?.size_id}
                    options={sizes.map((size) => ({
                      title: size.height ? `${size.length} x ${size.width} x ${size.height}` : `${size.length} x ${size.width}`,
                      value: size.id.toString(),
                    }))}
                    component={CustomSelect}
                    onChange={(value: string) => {
                      setFieldValue('size_id', value);
                      const values = formRef.current?.values
                        ? formRef.current.values
                        : initialState;
                      pageRef.current = { ...pageRef.current, page: Digits.One };
                      formRef.current = {
                        values: { ...values, size_id: value, confirmation_status: 'confirmed' },
                      };
                      debouncedResults(formRef.current?.values);
                    }}
                    className="form-input w-full"
                  />
                  <div className="flex items-end">
                    <Button
                      className='text-black w-full'
                      variant="solid"
                      color='primary'
                      type="reset"
                      onClick={() => {
                        resetForm();
                      }}
                    >
                      {t('clear')}
                    </Button>
                  </div>
                </div>
              </Form>
            );
          }}
        </Formik>
        {/* Card View */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resellerOrders.map((order) => (
            <Card key={order.id} className="shadow-md hover:shadow-xl transition-shadow bg-[#F9FAFB]">
              <CardHeader className="flex flex-col gap-3 items-start pb-3 border-b ">
                <div className="flex justify-between items-center w-full">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium text-gray-700">{order.createdAt}</span>
                  </div>
                  <span className="text-sm font-semibold text-primary">#{order.order_number}</span>
                </div>
              </CardHeader>

              <CardBody className="py-4 space-y-4">
                {/* Customer Info */}
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-xs text-gray-500 mb-1">{t('customer_name')}</p>
                  <p className="font-semibold text-base text-gray-800">{order.user?.first_name} {order.user?.last_name}</p>
                  <p className="text-sm text-gray-600 mt-1">{order.user?.email}</p>
                </div>

                {/* Order Items */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 mb-2">
                    <Package className="w-4 h-4 text-primary" />
                    <p className="text-sm font-semibold text-gray-800">
                      {t('order_items')} ({order.order_items?.length || 0})
                    </p>
                  </div>
                  <div className="space-y-2 max-h-40 overflow-y-auto bg-gray-50 p-3 rounded-lg">
                    {order.order_items?.map((item: any, idx: number) => (
                      <div key={idx} className="text-sm border-l-3 border-primary pl-3 py-1">
                        <div className="flex justify-between items-start">
                          <span className="font-medium text-gray-800">{item.product}</span>
                          <span className="text-gray-600 font-semibold text-xs">{item.quantity} {t('pieces')}</span>
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                          {item.size} • {item.finish}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Production Status Dropdown */}
                <div className="pt-2">
                  <Select
                    label={t('production_status')}
                    size="sm"
                    variant="bordered"
                    selectedKeys={order.status ? [order.status] : []}
                    onChange={(e) => handleProductionStatusChange(order.id, e.target.value)}
                    classNames={{
                      trigger: "min-h-unit-10 h-unit-10 bg-white",
                      value: "text-small font-medium"
                    }}
                  >
                    {Object.entries(ProductionOrderStatus).map(([key, value]) => (
                      <SelectItem key={value}>
                        {t(value)}
                      </SelectItem>
                    ))}
                  </Select>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>

        {/* Pagination */}
        {resellerOrders.length > 0 && (
          <div className="flex justify-between items-center mt-6 px-2">
            <div className="text-sm text-gray-600">
              {t('showing')} {((pageRef.current.page - 1) * pageRef.current.limit) + 1} {t('to')} {Math.min(pageRef.current.page * pageRef.current.limit, totalCountRef.current)} {t('of')} {totalCountRef.current} {t('results')}
            </div>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="flat"
                isDisabled={pageRef.current.page === 1}
                onClick={() => handleSetPageDetails(formRef.current?.values || initialState, { ...pageRef.current, page: pageRef.current.page - 1 })}
              >
                {t('previous')}
              </Button>
              <div className="flex items-center gap-1">
                {Array.from({ length: Math.min(5, Math.ceil(totalCountRef.current / pageRef.current.limit)) }, (_, i) => {
                  const pageNum = i + 1;
                  return (
                    <Button
                      key={pageNum}
                      size="sm"
                      variant={pageRef.current.page === pageNum ? 'solid' : 'flat'}
                      color={pageRef.current.page === pageNum ? 'primary' : 'default'}
                      onClick={() => handleSetPageDetails(formRef.current?.values || initialState, { ...pageRef.current, page: pageNum })}
                    >
                      {pageNum}
                    </Button>
                  );
                })}
              </div>
              <Button
                size="sm"
                variant="flat"
                isDisabled={pageRef.current.page >= Math.ceil(totalCountRef.current / pageRef.current.limit)}
                onClick={() => handleSetPageDetails(formRef.current?.values || initialState, { ...pageRef.current, page: pageRef.current.page + 1 })}
              >
                {t('next')}
              </Button>
            </div>
          </div>
        )}

        {resellerOrders.length === 0 && (
          <div className="text-center py-12">
            <Package className="w-16 h-16 mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500 text-lg">{t('no_data_found')}</p>
          </div>
        )}
      </div>

      <CustomDialogue
        size='3xl'
        title={`${t('order')} ${t('details')} ${orderRef.current ? '- ' + orderRef.current.order_number : ''}`}
        openDialog={openDialog}
        handleDialogClose={handleDialogClose}
        bodyContent={<OrderDetailPage order={orderRef.current} />}
      />

      <CustomDialogue
        size='3xl'
        title={`${t('order')} ${t('edit')} ${orderRef.current ? '- ' + orderRef.current.order_number : ''}`}
        openDialog={openEdit}
        handleDialogClose={handleEditClose}
        bodyContent={<OrderEditPage
          order={orderRef.current}
          handleDialogClose={handleEditClose}
          refectch={refectch}
        />}
      />

      {/* <CustomDialogue
        size='5xl'
        title={`${t('print')} ${t('order')} ${orderRef.current ? '- ' + orderRef.current.order_number : ''}`}
        openDialog={openPrint}
        handleDialogClose={handlePrintClose}
        bodyContent={<OrderPrintPage order={orderRef.current} />}
      /> */}
    </div>
  )
}

export default AdminOrders