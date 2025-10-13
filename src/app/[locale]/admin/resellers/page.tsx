'use client';

import ConfirmBox from '@/components/ConfirmBox';
import CustomDialogue from '@/components/CustomDialogue';
import CustomTable from '@/components/CustomTable';
import { CustomInput, CustomSelect } from '@/FormikFields';
import { IColumn, Pagination } from '@/models/base-type';
import { Reseller } from '@/models/seller';
import resellerService from '@/services/reseller-service';
import { PAGINATION } from '@/utils/constant';
import { DateTimeToDate_String } from '@/utils/dateFormat';
import { Digits, HttpStatusCode, UserStatus } from '@/utils/enums';
import { Button } from '@heroui/react';
import { Field, Form, Formik } from 'formik';
import { debounce } from 'lodash';
import { useTranslations } from 'next-intl';
import { useParams } from 'next/navigation';
import React, { useRef, useState } from 'react';
import toast from 'react-hot-toast';
import ResellerDetailPage from './ResellerDetailPage';
import ResellerForm from './ResellerForm';

interface IFilter {
  search: string;
  status: string;
}


export interface ProductModel {
  id?: number;
  index?: number;
  name: string;
  description: string;
  price: number;
  createdAt: string;
}


const Resellers = () => {
  const t = useTranslations();
  const totalCountRef = React.useRef(Digits.One);
  const pageRef = React.useRef<Pagination>(PAGINATION);
  const formRef = React.useRef<any>(null);
  const resellerRef = useRef<any>(null)

  const params = useParams();
  const [openDialog, setOpenDialog] = React.useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [openDetailDialog, setOpenDetailDialog] = useState(false);
  const [selectedId, setSelectedId] = useState<number>();
  const [reseller, setReseller] = useState<Array<Reseller>>([])

  const handleDialogOpen = () => setOpenDialog(true);
  const handleDialogClose = () => setOpenDialog(false);
  const handleDetailDialogOpen = () => setOpenDetailDialog(true);
  const handleDetailDialogClose = () => setOpenDetailDialog(false);


  React.useEffect(() => {
    (async function fetchAllResellerOrders() {
      fetchAllReseller(formRef.current?.values || initialState);
    })();
    return () => {
      setReseller([]);
    };
  }, []);

  const fetchAllReseller = async (filter: IFilter) => {
    await resellerService
      .getAllReseller(
        filter?.search ? filter?.search : '',
        filter?.status ? filter?.status : '',
        pageRef.current,
      )
      .then((response) => {
        if (response?.data?.statusCode === HttpStatusCode.Success) {
          totalCountRef.current = response?.data?.data?.total;
          const responseData = response?.data?.data?.rows;

          const mapResponseToColumns = (res: Reseller, index: number) => {
            return {
              id: Number(res.id),
              index: index + 1,
              first_name: `${res.first_name}`,
              last_name: `${res.last_name}`,
              email: res.email ?? "",
              country_code: `${res.country_code || ""}`,
              phone_number: `${res.phone_number || ""}`,
              address_line1: `${res.address_line1 || ""}`,
              address_line2: ` ${res.address_line2 || ""}`,
              country: `${res.country || ""}`,
              province: `${res.province || ""}`,
              city: `${res.city || ""}`,
              zip: res.zip ?? "",
              role: res.role ?? "",
              status: res.status ?? "",
              createdAt: res.createdAt ? DateTimeToDate_String(res.createdAt) : "",
            };
          };

          const customResponse = responseData.map(mapResponseToColumns);
          setReseller(customResponse);
        }
      });
  };

  const initialState: IFilter = {
    search: '',
    status: ''
  };

  const columns: Array<IColumn> = React.useMemo(
    () => [
      {
        name: 'index',
        data: 'index',
      },
      {
        name: 'first_name',
        data: 'first_name',
      },
      {
        name: 'last_name',
        data: 'last_name',
      },
      {
        name: 'email',
        data: 'email'
      },
      {
        name: 'date',
        data: 'createdAt',
      },
      {
        name: 'statusDropdown',
        data: 'statusDropdown',
      },
      {
        name: 'actions',
        data: 'actions',
      },
    ],
    [],
  );

  const debouncedResults = React.useMemo(() => {
    return debounce(fetchAllReseller, 300);
  }, []);

  React.useEffect(() => {
    return () => {
      debouncedResults.cancel();
    };
  });

  const handleEditClick = (reseller: any) => {
    resellerRef.current = reseller;
    handleDialogOpen();
  }

  const handleDeleteClick = (id: number) => {
    setSelectedId(Number(id));
    setDeleteOpen(true)
  }

  const handleViewClick = (row: Reseller) => {
    resellerRef.current = row;
    handleDetailDialogOpen();
  }

  const handleSetPageDetails = async (filter: IFilter, pageDetail: Pagination) => {
    pageRef.current = pageDetail;
    await fetchAllReseller(filter || initialState);
  };

  const handleDeleteConfirm = async () => {
    if (!selectedId) return;
    const response: any = await resellerService.deleteReseller(selectedId);
    if (response?.data.statusCode === HttpStatusCode.Success) {
      toast.success(response?.data?.message);
      await fetchAllReseller({} as IFilter)
      setDeleteOpen(false)
    }
  }

  const handleStatusChange = async (id: any, status: any) => {
    const response: any = await resellerService.updateResellerStatus(id, { status });
    if (response?.data.statusCode === HttpStatusCode.Success) {
      toast.success(response?.data?.message);
      await fetchAllReseller({} as IFilter)
    }
  }

  const onResellerUpdate = () => {
    handleDialogClose();
    fetchAllReseller({} as IFilter)
  }

  return (
    <>
      <div className='flex justify-between items-center w-full mb-5'>
        <p className='text-2xl'>{t('sidebar_resellers')}</p>
      </div>
      <div className="bg-white rounded-xl p-4">
        <Formik
          initialValues={initialState}
          onSubmit={(data) => {
            formRef.current = { values: data };
            fetchAllReseller(data);
          }}
          enableReinitialize
          onReset={() => {
            formRef.current = { values: null };
            fetchAllReseller(initialState);
          }}
        >
          {(props) => {
            const { values, setFieldValue, handleSubmit, resetForm } = props;
            return (
              <Form onSubmit={handleSubmit} noValidate className='flex items-end mb-5 gap-4 w-full max-[1300px]:flex-wrap'>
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
                    formRef.current = {
                      values: { ...values, search: value },
                    };
                    debouncedResults(formRef.current?.values);
                  }}
                  className="form-input w-[300px]"
                />
                <Field
                  label={t('select_status')}
                  placeholder={t('select_status')}
                  name="status"
                  value={values?.status}
                  options={Object.entries(UserStatus).map(([type, value]) => ({
                    title: type,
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
                      values: { ...values, status: value },
                    };
                    debouncedResults(formRef.current?.values);
                  }}
                  className="form-input w-[250px]"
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
                  {t('clear')}
                </Button>
              </Form>
            );
          }}
        </Formik>

        <CustomTable
          columns={columns}
          data={reseller}
          pageRef={pageRef}
          totalCountRef={totalCountRef}
          onSetPageDetailsReceived={handleSetPageDetails}
          formRef={formRef}
          Edit
          View
          statusDropdown
          Delete
          onEditClickReceived={handleEditClick}
          onDeleteClickReceived={handleDeleteClick}
          onViewClickReceived={handleViewClick}
          onStatusChangeClickReceived={handleStatusChange}
        />
      </div>

      <CustomDialogue
        size='2xl'
        title={`${t('update')} ${t('reseller')}`}
        openDialog={openDialog}
        handleDialogClose={handleDialogClose}
        bodyContent={
          <ResellerForm
            reseller={resellerRef.current}
            onResellerUpdate={onResellerUpdate}
            handleDialogClose={handleDialogClose}
          />
        }
      />

      <ConfirmBox
        title={t('confirm_delete')}
        message={t('are_you_sure_delete', {item: t('reseller')})}
        openDialog={deleteOpen}
        handleDialogClose={() => setDeleteOpen(false)}
        handleSuccess={handleDeleteConfirm}
      />

      <CustomDialogue
        size='3xl'
        title={`${t('reseller')} ${t('details')}`}
        openDialog={openDetailDialog}
        handleDialogClose={handleDetailDialogClose}
        bodyContent={
          <ResellerDetailPage reseller={resellerRef.current} />
        }
      />
    </>
  )
}

export default Resellers