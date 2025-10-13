'use client';

import ConfirmBox from '@/components/ConfirmBox';
import DialogForm from '@/components/CustomDialogue';
import CustomTable from '@/components/CustomTable';
import { CustomInput, CustomSelect } from '@/FormikFields';
import { IColumn, Pagination } from '@/models/base-type';
import { Reseller } from '@/models/seller';
import agentService from '@/services/agent-service';
import { PAGINATION } from '@/utils/constant';
import { DateTimeToDate_String } from '@/utils/dateFormat';
import { Digits, HttpStatusCode, UserStatus } from '@/utils/enums';
import { Button } from '@heroui/react';
import { Field, Form, Formik } from 'formik';
import { debounce } from 'lodash';
import { useTranslations } from 'next-intl';
import React, { useRef, useState } from 'react';
import toast from 'react-hot-toast';
import AgentForm from './AgentForm';

interface IFilter {
  search: string;
  status: string;
}

const AgentPage = () => {
  const t = useTranslations();
  const totalCountRef = React.useRef(Digits.One);
  const agentRef = useRef<any>(null);
  const pageRef = React.useRef<Pagination>(PAGINATION);
  const formRef = React.useRef<any>(null);

  const [deleteOpen, setDeleteOpen] = useState(false);
  const [openForm, setOpenForm] = useState(false);
  const [selectedId, setSelectedId] = useState<number>();
  const [reseller, setReseller] = useState<Array<Reseller>>([])
  const handleDialogOpen = () => setOpenForm(true);
  const handleDialogClose = () => setOpenForm(false);


  React.useEffect(() => {
    (async function fetchAllResellerOrders() {
      fetchAllAgents(formRef.current?.values || initialState);
    })();
    return () => {
      setReseller([]);
    };
  }, []);

  const fetchAllAgents = async (filter: IFilter) => {
    await agentService
      .getAllAgent(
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
              countryId: `${res.countryId || ""}`,
              province: `${res.province || ""}`,
              provinceId: `${res.provinceId || ""}`,
              city: `${res.city || ""}`,
              cityId: `${res.cityId || ""}`,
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
    return debounce(fetchAllAgents, 300);
  }, []);

  React.useEffect(() => {
    return () => {
      debouncedResults.cancel();
    };
  });

  const handleEditClick = (reseller: any) => {
    agentRef.current = reseller;
    handleDialogOpen();
  }

  const handleDeleteClick = (id: number) => {
    setSelectedId(Number(id));
    setDeleteOpen(true)
  }

  const handleSetPageDetails = async (filter: IFilter, pageDetail: Pagination) => {
    pageRef.current = pageDetail;
    await fetchAllAgents(filter || initialState);
  };

  const handleDeleteConfirm = async () => {
    if (!selectedId) return;
    const response: any = await agentService.deleteAgent(selectedId);
    if (response?.data.statusCode === HttpStatusCode.Success) {
      toast.success(response?.data?.message);
      await fetchAllAgents({} as IFilter)
      setDeleteOpen(false)
    }
  }

  const handleStatusChange = async (id: any, status: any) => {
    const response: any = await agentService.updateAgentStatus(id, { status });
    if (response?.data.statusCode === HttpStatusCode.Success) {
      toast.success(response?.data?.message);
      await fetchAllAgents({} as IFilter)
    }
  }

  const handleAddClick = () => {
    agentRef.current = null
    setOpenForm(true);
  }

  const handleSubmit = () => {
    fetchAllAgents({} as IFilter)
    setOpenForm(false);
  }

  return (
    <>
      <div className='flex justify-between items-center w-full mb-5'>
        <p className='text-2xl'>{t('sidebar_agents')}</p>
        <div className='flex justify-between items-center gap-4'>
          <Button variant="solid" color='primary' className='text-black' onClick={handleAddClick}>
            {t('add')}
          </Button>
        </div>
      </div>
      <div className="bg-white rounded-xl p-4">
        <Formik
          initialValues={initialState}
          onSubmit={(data) => {
            formRef.current = { values: data };
            fetchAllAgents(data);
          }}
          enableReinitialize
          onReset={() => {
            formRef.current = { values: null };
            fetchAllAgents(initialState);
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
                    title: t(value),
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
          onSetPageDetailsReceived={handleSetPageDetails}
          formRef={formRef}
          totalCountRef={totalCountRef}
          Edit
          statusDropdown
          Delete
          onEditClickReceived={handleEditClick}
          onDeleteClickReceived={handleDeleteClick}
          onStatusChangeClickReceived={handleStatusChange}
        />
      </div>

      <DialogForm
        size='2xl'
        title={agentRef.current?.id ? t('update') : t('add')}
        openDialog={openForm}
        handleDialogClose={handleDialogClose}
        bodyContent={<AgentForm
          agent={agentRef.current}
          onSubmit={handleSubmit}
          handleDialogClose={handleDialogClose}
        />}
      />

      <ConfirmBox
        title={t('confirm_delete')}
        message={t('are_you_sure_delete', {item: t('agent')})}
        openDialog={deleteOpen}
        handleDialogClose={() => setDeleteOpen(false)}
        handleSuccess={handleDeleteConfirm}
      />
    </>
  )
}

export default AgentPage