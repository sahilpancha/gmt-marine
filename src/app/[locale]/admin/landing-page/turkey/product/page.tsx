'use client';

import ConfirmBox from '@/components/ConfirmBox';
import CustomAddUpdateProduct from '@/components/CustomAddUpdateProduct';
import DialogForm from '@/components/CustomDialogue';
import CustomTable from '@/components/CustomTable';
import { CustomInput } from '@/FormikFields';
import { IColumn, Pagination } from '@/models/base-type';
import finishService from '@/services/finish-service';
import productService from '@/services/product-service';
import { PAGINATION } from '@/utils/constant';
import { DateTimeToDate_String } from '@/utils/dateFormat';
import { Digits, HttpStatusCode } from '@/utils/enums';
import { Button } from '@heroui/react';
import { Field, Form, Formik } from 'formik';
import { debounce } from 'lodash';
import { useTranslations } from 'next-intl';
import React, { useState } from 'react';
import toast from 'react-hot-toast';

interface IFilter {
  search: string;
  country?: string;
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
  const t = useTranslations();
  const totalCountRef = React.useRef(Digits.One);
  const pageRef = React.useRef<Pagination>(PAGINATION);
  const productRef = React.useRef<any>(null);
  const formRef = React.useRef<any>(null);

  const [open, setOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<number>();
  const [products, setProducts] = useState<Array<ProductModel>>([])
  const [finishes, setFinishes] = React.useState<any[]>([]);
  
  const handleDialogOpen = () => setOpen(true);
  const handleDialogClose = () => setOpen(false);

  React.useEffect(() => {
    (async function fetchAllResellerOrders() {
      fetchAllProducts(formRef.current?.values || initialState);
      await fetchFinishes();
    })();
    return () => {
      setProducts([]);
    };
  }, []);

  const fetchAllProducts = async (filter: IFilter) => {
    await productService
      .getAllProducts(
        filter?.search ? filter?.search : '',
        pageRef.current,
        'turkey',
      )
      .then((response: any) => {
        if (response?.data?.statusCode === HttpStatusCode.Success) {
          totalCountRef.current = response?.data?.data?.total;
          const responseData = response?.data?.data?.rows;
          console.log("🚀 ~ fetchAllProducts ~ responseData:", responseData)
          
          const mapResponseToColumns = (res: any, index: number) => {
            return {
              id: Number(res.id),
              index: index + 1,
              name: res?.name ?? '',
              description: res?.description ?? '',
              price: res?.price ?? '',
              primary_image: res?.primary_image ?? '',
              secondary_image: res?.secondary_image ?? '',
              color_id: res?.color_id ?? '',
              createdAt: res?.createdAt ? DateTimeToDate_String(res?.createdAt) : ``,
            };
          };

          const customResponse = responseData.map(mapResponseToColumns);
          setProducts(customResponse);
        }
      });
  };

  const handleAddClick = () => {
    productRef.current = null
    handleDialogOpen();
  }

  const initialState: IFilter = {
    search: '',
  };

  const columns: Array<IColumn> = React.useMemo(
    () => [
      {
        name: 'index',
        data: 'index',
      },
      {
        name: 'name',
        data: 'name',
      },
      {
        name: 'description',
        data: 'description'
      },
      {
        name: 'price',
        data: 'price',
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
    return debounce(fetchAllProducts, 300);
  }, []);

  React.useEffect(() => {
    return () => {
      debouncedResults.cancel();
    };
  });

  const handleEditClick = (prod: any) => {
    productRef.current = prod;
    handleDialogOpen();
  }

  const handleDeleteClick = (id: number) => {
    setSelectedId(Number(id));
    setDeleteOpen(true)
  }

  const handleDeleteConfirm = async () => {
    if (!selectedId) return;
    const response: any = await productService.deleteProduct(selectedId);
    if (response?.data.statusCode === HttpStatusCode.Success) {
      toast.success(response?.data?.message);
      await fetchAllProducts({} as IFilter)
      setDeleteOpen(false)
    }
  }

  const handleSetPageDetails = async (filter: IFilter, pageDetail: Pagination) => {
    pageRef.current = pageDetail;
    await fetchAllProducts(filter || initialState);
  };

  // const handleSubmit = () => {
  //   fetchAllProducts({} as IFilter)
  //   handleDialogClose();
  // }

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
    
  const handleProductSubmit = async (values: any) => {
    const dataToSave: any = {
      name: values?.name,
      description: values?.description,
      price: parseFloat(values?.price) || 0,
      color_id: Number(values?.color[0]),
      primary_image: values?.primary_image,
      secondary_image: values?.secondary_image,
      country : "turkey"
    };

    console.log("Result : ", dataToSave);

    if (productRef.current?.id) {
      // Update existing product
      const response: any = await productService.updateProduct(
        Number(productRef.current.id),
        dataToSave
      );
      if (response?.data.statusCode === HttpStatusCode.Success) {
        toast.success(response?.data?.message);
        await fetchAllProducts({} as IFilter);
        handleDialogClose();
      }
    } else {
      // Add new product
      const response: any = await productService.addProduct(dataToSave);
      if (response?.data.statusCode === HttpStatusCode.Success) {
        toast.success(response?.data?.message);
        await fetchAllProducts({} as IFilter);
        handleDialogClose();
      }
    }
  };

  return (
    <>
      <div className='flex justify-between items-center w-full mb-5'>
        <p className='text-2xl'>{t('sidebar_product')}</p>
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
            fetchAllProducts(data);
          }}
          enableReinitialize
          onReset={() => {
            formRef.current = { values: null };
            fetchAllProducts(initialState);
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
          data={products}
          onSetPageDetailsReceived={handleSetPageDetails}
          pageRef={pageRef}
          formRef={formRef}
          totalCountRef={totalCountRef}
          Edit
          Delete
          onEditClickReceived={handleEditClick}
          onDeleteClickReceived={handleDeleteClick}

        />
      </div>

      <DialogForm
        size='2xl'
        title={productRef.current?.id ? `${t('update')} ${t('sidebar_product')}` : `${t('add')} ${t('sidebar_product')}`}
        openDialog={open}
        handleDialogClose={handleDialogClose}
        // bodyContent={<AddUpdateProduct
        //   product={productRef.current}
        //   onSubmit={handleSubmit}
        //   handleDialogClose={handleDialogClose}
        // />}
        bodyContent={<CustomAddUpdateProduct
          product={productRef.current}
          onSubmit={handleProductSubmit}
          colors={finishes}
          handleDialogClose={handleDialogClose}
        />}
      />

      <ConfirmBox
        title={t('confirm_delete')}
        message={t('are_you_sure_delete', { item: t('sidebar_product') })}
        openDialog={deleteOpen}
        handleDialogClose={() => setDeleteOpen(false)}
        handleSuccess={handleDeleteConfirm}
      />
    </>
  )
}

export default Product