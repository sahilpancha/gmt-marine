'use client';

import React, { useState } from 'react'
import { useParams } from 'next/navigation';
import productService from '@/services/product-service';
import { HttpStatusCode } from '@/utils/enums';
import { Field, Form, Formik } from 'formik';
import CustomTable from '@/components/CustomTable';
import { IColumn, Pagination } from '@/models/base-type';
import { PAGINATION } from '@/utils/constant';
import { CustomInput } from '@/FormikFields';
import { debounce } from 'lodash';
import { DateTimeToDate_String } from '@/utils/dateFormat';
import { IProductModel } from '@/models/product';
import { Button } from '@heroui/react';
import AddUpdateProduct from '@/app/[locale]/admin/product/AddUpdateProduct';
import ConfirmBox from '@/components/ConfirmBox';
import toast from 'react-hot-toast';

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

export interface ProductModel {
  id?: number;
  index?: number;
  name: string;
  description: string;
  price: number;
  createdAt: string;
}


const Product = () => {

  const pageRef = React.useRef<Pagination>(PAGINATION);
  const formRef = React.useRef<any>(null);

  const params = useParams();
  const locale = (params && (params as any).locale) || (typeof window !== 'undefined' ? window.location.pathname.split('/')[1] : 'en');
  const [open, setOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState([]);
  const [selectedId, setSelectedId] = useState<number>();
  const [products, setProducts] = useState<Array<ProductModel>>([])

  React.useEffect(() => {
    (async function fetchAllResellerOrders() {
      fetchAllProducts(formRef.current?.values || initialState);
    })();
    return () => {
      setProducts([]);
    };
  }, []);

  const fetchAllProducts = async (filter: IFilter) => {
    await productService
      .getAllProducts()
      .then((response) => {
        if (response?.data?.statusCode === HttpStatusCode.Success) {
          const mapResponseToColumns = (res: IProductModel, index: number) => {
            return {
              id: Number(res.id),
              index: index + 1,
              name: res?.name ?? '',
              description: res?.description ?? '',
              price: res?.price ?? '',
              primaryImage: res?.primaryImage ?? '',
              secondaryImage: res?.secondaryImage ?? '',
              createdAt: res?.createdAt ? DateTimeToDate_String(res?.createdAt) : ``,
            };
          };

          const customResponse = response?.data?.data.map(mapResponseToColumns);
          setProducts(customResponse);
        }
      });
  };

  const handleAddClick = () => {
    setOpen(true)
  }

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
        name: 'Name',
        data: 'name',
      },
      {
        name: 'Description',
        data: 'description'
      },
      {
        name: 'Price',
        data: 'price',
      },
      {
        name: 'Date',
        data: 'createdAt',
      },
      {
        name: 'Actions',
        data: 'actions',
      },
    ],
    [],
  );

  const debouncedResults = React.useMemo(() => {
    return debounce(fetchAllProducts, 300);
  }, []);

  React.useEffect(() => {
    return () => {
      debouncedResults.cancel();
    };
  });

  const handleEditClick = (prod: any) => {
    console.log("🚀 ~ handleEditClick ~ prod:", prod)
    setSelectedProduct(prod)
    setOpen(true)
  }

  const handleDeleteClick = (id: number) => {
    console.log("🚀 ~ handleDeleteClick ~ id:", id)
    setSelectedId(Number(id));
    setDeleteOpen(true)
  }

  const handleDeleteConfirm = async () => {
    if(!selectedId) return;
    const response: any = await productService.deleteProduct(selectedId);
    if (response?.data.statusCode === HttpStatusCode.Success) {
      toast.success("Product Deleted successfully");
      console.log("🚀 ~ response:", response);
      await fetchAllProducts({} as IFilter)
      setDeleteOpen(false)
    }
  }

  return (
    <>
      <div className='flex justify-between items-center w-full mb-5'>
        <p className='text-2xl'>Products</p>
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
            fetchAllProducts(data);
          }}
          enableReinitialize
          onReset={() => {
            formRef.current = { values: null };
            fetchAllProducts(initialState);
          }}
        >
          {/* {(props) => {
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
          }} */}
        </Formik>
        <CustomTable
          columns={columns}
          data={products}
          pageRef={pageRef}
          formRef={formRef}
          Edit
          Delete
          onEditClickReceived={handleEditClick}
          onDeleteClickReceived={handleDeleteClick}

        />

        <AddUpdateProduct
          product={selectedProduct ? selectedProduct : null}
          open={open}
          onOpenChange={setOpen}
          onProductAdd={() => {
            console.log("Product added!");
          }}
          refetch={() => fetchAllProducts({} as IFilter)}
        />

        <ConfirmBox
          title={'Confirm Delete '}
          message={'Are You Sure You Want To Delete this Product !'}
          openDialog={deleteOpen}
          handleDialogClose={() => setDeleteOpen(false)}
          handleSuccess={handleDeleteConfirm}
        />


      </div>
    </>
  )
}

export default Product