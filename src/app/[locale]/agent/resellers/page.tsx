'use client';

import React, { useRef, useState } from 'react'
import { useParams } from 'next/navigation';
import { Digits, HttpStatusCode, UserStatus } from '@/utils/enums';
import { Field, Form, Formik } from 'formik';
import CustomTable from '@/components/CustomTable';
import { IColumn, Pagination } from '@/models/base-type';
import { PAGINATION } from '@/utils/constant';
import { CustomInput, CustomSelect } from '@/FormikFields';
import { debounce } from 'lodash';
import { DateTimeToDate_String } from '@/utils/dateFormat';
import { Button } from '@heroui/react';
import ConfirmBox from '@/components/ConfirmBox';
import toast from 'react-hot-toast';
import resellerService from '@/services/reseller-service';
import { Reseller } from '@/models/seller';
import CustomDialogue from '@/components/CustomDialogue';
import ResellerForm from '../../admin/resellers/ResellerForm';
import ResellerDetailPage from '../../admin/resellers/ResellerDetailPage';
import agentService from '@/services/agent-service';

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
  const totalCountRef = React.useRef(Digits.One);
  const pageRef = React.useRef<Pagination>(PAGINATION);
  const formRef = React.useRef<any>(null);
  const resellerRef = useRef<any>(null)

  const params = useParams();
  const locale = (params && (params as any).locale) || (typeof window !== 'undefined' ? window.location.pathname.split('/')[1] : 'en');
  // const [open, setOpen] = useState(false);
  const [openDialog, setOpenDialog] = React.useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [openDetailDialog, setOpenDetailDialog] = useState(false);
  const [selectedData, setSelectedData] = useState([]);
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
    await agentService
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
        name: 'createdAt',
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
    console.log("🚀 ~ handleEditClick ~ reseller:", reseller)
    resellerRef.current = reseller;
    handleDialogOpen();
  }

  const handleDeleteClick = (id: number) => {
    console.log("🚀 ~ handleDeleteClick ~ id:", id)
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
      toast.success("Reseller Deleted successfully");
      console.log("🚀 ~ response:", response);
      await fetchAllReseller({} as IFilter)
      setDeleteOpen(false)
    }
  }

  const handleStatusChange = async (id: any, status: any) => {
    console.log("🚀 ~ handleStatusChange ~ status:", status)
    console.log("🚀 ~ handleStatusChange ~ id:", id)

    const response: any = await resellerService.updateResellerStatus(id, { status });
    if (response?.data.statusCode === HttpStatusCode.Success) {
      toast.success("Status Changed successfully");
      console.log("🚀 ~ response:", response);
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
        <p className='text-2xl'>Resellers</p>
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

                <Field
                  label="Select Status"
                  placeholder="Select Status"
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
                  Clear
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
          // Delete
          onEditClickReceived={handleEditClick}
          onDeleteClickReceived={handleDeleteClick}
          onViewClickReceived={handleViewClick}
          onStatusChangeClickReceived={handleStatusChange}

        />
        <CustomDialogue
          size='2xl'
          title={'Update'}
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
          title={'Confirm Delete '}
          message={'Are You Sure You Want To Delete this Product !'}
          openDialog={deleteOpen}
          handleDialogClose={() => setDeleteOpen(false)}
          handleSuccess={handleDeleteConfirm}
        />

        <CustomDialogue
          size='3xl'
          title={'Reseller Details'}
          openDialog={openDetailDialog}
          handleDialogClose={handleDetailDialogClose}
          bodyContent={
            <ResellerDetailPage reseller={resellerRef.current} />
          }
        />

      </div>
    </>
  )
}

export default Resellers