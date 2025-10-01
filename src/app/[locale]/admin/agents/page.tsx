'use client';

import React, { useRef, useState } from 'react'
import { useParams } from 'next/navigation';
import { Digits, HttpStatusCode } from '@/utils/enums';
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
import ViewReseller from '@/components/Reseller/ViewReseller';
import UpdateReseller, { statusOptions } from '@/components/Reseller/UpdateReseller';
import DialogForm from '@/components/CustomDialogue';
import AddUpdateProduct from './AgentForm';
import AddUpdateAgentForm from './AgentForm';
import AgentForm from './AgentForm';
import agentService from '@/services/agent-service';

interface IFilter {
  search: string;
  status: string;
}



const AgentPage = () => {

  const agentRef = useRef<any>(null);
  const pageRef = React.useRef<Pagination>(PAGINATION);
  const formRef = React.useRef<any>(null);

  const params = useParams();
  const locale = (params && (params as any).locale) || (typeof window !== 'undefined' ? window.location.pathname.split('/')[1] : 'en');
  // const [open, setOpen] = useState(false);
  const [openDialog, setOpenDialog] = React.useState(false);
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

          const customResponse = response?.data?.data.map(mapResponseToColumns);
          console.log("🚀 ~ fetchAllAgents ~ customResponse:", customResponse)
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
    return debounce(fetchAllAgents, 300);
  }, []);

  React.useEffect(() => {
    return () => {
      debouncedResults.cancel();
    };
  });

  const handleEditClick = (reseller: any) => {
    debugger;
    console.log("🚀 ~ handleEditClick ~ reseller:", reseller)
    agentRef.current = reseller;
    handleDialogOpen();
  }

  const handleDeleteClick = (id: number) => {
    console.log("🚀 ~ handleDeleteClick ~ id:", id)
    setSelectedId(Number(id));
    setDeleteOpen(true)
  }

  const handleViewClick = (id: number) => {
    console.log("🚀 ~ handleDeleteClick ~ id:", id)
    // setSelectedId(Number(id));
    // setOpenView(true)
  }

  const handleSetPageDetails = async (filter: IFilter, pageDetail: Pagination) => {
    pageRef.current = pageDetail;
    await fetchAllAgents(filter || initialState);
  };

  const handleDeleteConfirm = async () => {
    if (!selectedId) return;
    const response: any = await resellerService.deleteReseller(selectedId);
    if (response?.data.statusCode === HttpStatusCode.Success) {
      toast.success("Reseller Deleted successfully");
      console.log("🚀 ~ response:", response);
      await fetchAllAgents({} as IFilter)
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
      await fetchAllAgents({} as IFilter)
    }
  }

  const onResellerUpdate = () => {
    handleDialogClose(); 
    fetchAllAgents({} as IFilter)
  }

  const handleAddClick = () => {
    agentRef.current = null
    setOpenForm(true);
  }

  return (
    <>
      <div className='flex justify-between items-center w-full mb-5'>
        <p className='text-2xl'>Resellers</p>
        <div className='flex justify-between items-center gap-4'>
          <Button variant="solid" color='primary' className='text-black' onClick={handleAddClick}>
            Add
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
                  options={statusOptions.map((status) => ({
                    title: status.title,
                    value: status.value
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
        <DialogForm
          size='2xl'
          title={agentRef.current?.id ? 'Update' : 'Add' }
          openDialog={openForm}
          handleDialogClose={handleDialogClose}
          bodyContent={<AgentForm
            agent={agentRef.current}
            onSubmit={() => {}}
            handleDialogClose={handleDialogClose}
          />}
        />

        <ConfirmBox
          title={'Confirm Delete '}
          message={'Are You Sure You Want To Delete this Product !'}
          openDialog={deleteOpen}
          handleDialogClose={() => setDeleteOpen(false)}
          handleSuccess={handleDeleteConfirm}
        />

        {/* <ViewReseller
          title={'Reseller Details'}
          openViewDialog={openView}
          resellerId={selectedId}
          reseller={reseller}
          handleViewDialogClose={() => setOpenView(false)}
        /> */}


      </div>
    </>
  )
}

export default AgentPage