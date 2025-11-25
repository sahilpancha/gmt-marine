'use client';

import ConfirmBox from '@/components/ConfirmBox';
import DialogForm from '@/components/CustomDialogue';
import CustomTable from '@/components/CustomTable';
import { CustomInput, CustomSelect } from '@/FormikFields';
import { IColumn, Pagination } from '@/models/base-type';
import { Reseller } from '@/models/seller';
import { PAGINATION } from '@/utils/constant';
import { DateTimeToDate_String } from '@/utils/dateFormat';
import { Digits, HttpStatusCode, UserStatus } from '@/utils/enums';
import { Button } from '@heroui/react';
import { Field, Form, Formik } from 'formik';
import { debounce } from 'lodash';
import { useTranslations } from 'next-intl';
import React, { useRef, useState } from 'react';
import toast from 'react-hot-toast';
import UserForm from './UserForm';
import adminService from '@/services/admin-service';

interface IFilter {
  search: string;
  status: string;
  userType: string;
}

const UserPage = () => {
  const t = useTranslations();
  const totalCountRef = React.useRef(Digits.One);
  const userRef = useRef<any>(null);
  const pageRef = React.useRef<Pagination>(PAGINATION);
  const formRef = React.useRef<any>(null);

  const [deleteOpen, setDeleteOpen] = useState(false);
  const [openForm, setOpenForm] = useState(false);
  const [selectedId, setSelectedId] = useState<number>();
  const [user, setUser] = useState<Array<Reseller>>([])
  const handleDialogOpen = () => setOpenForm(true);
  const handleDialogClose = () => setOpenForm(false);


  React.useEffect(() => {
    (async function fetchAllResellerOrders() {
      const userTypes = 'managers';
      const filterWithConfirmation = { ...(formRef.current?.values || initialState), userType: userTypes };
      await fetchAllUsers(filterWithConfirmation);
    })();
    return () => {
      setUser([]);
    };
  }, []);

  const fetchAllUsers = async (filter: IFilter) => {
    await adminService
      .getAllUsers(
        filter?.search ? filter?.search : '',
        filter?.status ? filter?.status : '',
        pageRef.current,
        filter?.userType ? filter?.userType : 'managers',
        // filter.userType === 'managers'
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
              country_code: res.country_code ?? "",
              phone_number: `${res.phone_number || ""}`,
              role: res.role ?? "",
              status: res.status ?? "",
              createdAt: res.createdAt ? DateTimeToDate_String(res.createdAt) : "",
            };
          };

          const customResponse = responseData.map(mapResponseToColumns);
          setUser(customResponse);
        }
      });
  };

  const initialState: IFilter = {
    search: '',
    status: '',
    userType: ''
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
        name: 'actions',
        data: 'actions',
      },
    ],
    [],
  );

  const debouncedResults = React.useMemo(() => {

    return debounce(fetchAllUsers, 300);
  }, []);

  React.useEffect(() => {
    return () => {
      debouncedResults.cancel();
    };
  });

  const handleEditClick = (user: any) => {
    console.log("🚀 ~ handleEditClick ~ user:", user)
    userRef.current = user;
    handleDialogOpen();
  }

  const handleDeleteClick = (id: number) => {
    setSelectedId(Number(id));
    setDeleteOpen(true)
  }

  const handleSetPageDetails = async (filter: IFilter, pageDetail: Pagination) => {
    pageRef.current = pageDetail;
    const userTypes = 'managers';
    const filterWithConfirmation = { ...(filter || initialState), userType: userTypes };
    await fetchAllUsers(filterWithConfirmation);
  };

  const handleDeleteConfirm = async () => {
    if (!selectedId) return;
    
    const response: any = await adminService.deleteUser(selectedId);
    if (response?.data.statusCode === HttpStatusCode.Success) {
      toast.success(response?.data?.message);
      const userTypes = 'managers';
      const filterWithConfirmation = { ...(formRef.current?.values || initialState), userType: userTypes };
      await fetchAllUsers(filterWithConfirmation);
      setDeleteOpen(false)
    }
  }

  // const handleStatusChange = async (id: any, status: any) => {
  //   const response: any = await adminService.updateUserStatus(id, { status });
  //   if (response?.data.statusCode === HttpStatusCode.Success) {
  //     toast.success(response?.data?.message);
  //     const userTypes = 'managers';
  //     const filterWithConfirmation = { ...(formRef.current?.values || initialState), userType: userTypes };
  //     await fetchAllUsers(filterWithConfirmation);
  //   }
  // }

  const handleAddClick = () => {
    userRef.current = null
    setOpenForm(true);
  }

  const handleSubmit = async () => {
    const userTypes = 'managers';
    const filterWithConfirmation = { ...(formRef.current?.values || initialState), userType: userTypes };
    await fetchAllUsers(filterWithConfirmation);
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
            fetchAllUsers(data);
          }}
          enableReinitialize
          onReset={() => {
            formRef.current = { values: null };
            fetchAllUsers(initialState);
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
                {/* <Field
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
                /> */}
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
          data={user}
          pageRef={pageRef}
          onSetPageDetailsReceived={handleSetPageDetails}
          formRef={formRef}
          totalCountRef={totalCountRef}
          Edit
          // statusDropdown
          Delete
          onEditClickReceived={handleEditClick}
          onDeleteClickReceived={handleDeleteClick}
          // onStatusChangeClickReceived={handleStatusChange}
        />
      </div>

      <DialogForm
        size='2xl'
        title={userRef.current?.id ? t('update') : t('add')}
        openDialog={openForm}
        handleDialogClose={handleDialogClose}
        bodyContent={<UserForm
          user={userRef.current}
          onSubmit={handleSubmit}
          handleDialogClose={handleDialogClose}
        />}
      />

      <ConfirmBox
        title={t('confirm_delete')}
        message={t('are_you_sure_delete', { item: t('agent') })}
        openDialog={deleteOpen}
        handleDialogClose={() => setDeleteOpen(false)}
        handleSuccess={handleDeleteConfirm}
      />
    </>
  )
}

export default UserPage;