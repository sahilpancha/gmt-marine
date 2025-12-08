import CustomSelect from '@/components/CustomSelect';
import { CustomInput, CustomTextArea } from '@/FormikFields';
import CustomDropzoneInput from '@/FormikFields/CustomDropzoneInput';
import productService from '@/services/product-service';
import uploadService from '@/services/upload-service';
import { HttpStatusCode } from '@/utils/enums';
import { Button, ModalBody, ModalFooter } from '@heroui/react';
import { Field, Form, Formik } from 'formik';
import { useTranslations } from 'next-intl';
import React from 'react';
import toast from 'react-hot-toast';
import * as Yup from "yup";

interface ProductFormProps {
    product: any;
    onSubmit?: () => void;
    handleDialogClose: () => void;

}

const AddUpdateProduct: React.FC<ProductFormProps> = ({ product, handleDialogClose, onSubmit }) => {
    const t = useTranslations();
    const COLORS = [
        { value: 'gold_brushed', name: "GREEN 01 - Gold Brushed" },
        { value: 'rose_gold', name: "GREEN 02 - Rose Gold" },
        { value: 'light_gold', name: "GREEN 03 - Light Gold" },
    ]
    const initialState: any = {
        name: "",
        description: "",
        price: "",
        color: "",
        primary_image: null,
        secondary_image: null,
    };

    const newProduct = { ...product };
    const getData = () => (product ? newProduct : initialState);

    const handleSubmit = async (value: any) => {
        debugger
        const dataToSave: any = {
            name: value?.name,
            description: value?.description,
            price: parseFloat(value?.price) || 0,
            color: value?.color[0],
            primary_image: value?.primary_image,
            secondary_image: value?.secondary_image,
        }
        console.log("Values : ", value)
        return
        if (product && product.id) {
            const response: any = await productService.updateProduct(Number(product.id), dataToSave);
            if (response?.data.statusCode === HttpStatusCode.Success) {
                toast.success(response?.data?.message);
                onSubmit?.();
            }
        } else {
            const response: any = await productService.addProduct(dataToSave);
            if (response?.data.statusCode === HttpStatusCode.Success) {
                toast.success(response?.data?.message);
                onSubmit?.();
            }
        }

    };

    const ProductSchema = Yup.object().shape({
        name: Yup.string().required(t('validation_required')).min(3, t('validation_min', { min: 3 })),
        description: Yup.string()
            .required(t('validation_required'))
            .min(10, t('validation_min', { min: 10 })),
        price: Yup.number()
            .required(t('validation_required'))
            .positive(t('validation_positive')),
        color: Yup.array()
            .of(Yup.string())
            .min(1, "Select at least one Color"),
        primary_image: Yup.string()
            .required(t('validation_required')),
        secondary_image: Yup.string()
            .required(t('validation_required')),
    });

    return (


        <Formik
            initialValues={getData()}
            onSubmit={handleSubmit}
            validationSchema={ProductSchema}
            enableReinitialize
        >
            {(props) => {
                const { values, handleSubmit, setFieldValue } = props;
                return (
                    <Form onSubmit={handleSubmit}>
                        <ModalBody className="flex flex-col gap-4 max-h-[70vh] overflow-y-auto">
                            <Field
                                label={`${t('sidebar_product')} ${t('name')}`}
                                type="text"
                                name="name"
                                value={values?.name}
                                onChange={(value: string) => setFieldValue("name", value)}
                                component={CustomInput}
                            />

                            <Field
                                label={`${t('description')}`}
                                name="description"
                                value={values?.description}
                                onChange={(value: string) => setFieldValue("description", value)}
                                component={CustomTextArea}
                            />

                            <Field
                                label={`${t('price')}`}
                                type="number"
                                name="price"
                                value={values?.price}
                                onChange={(value: string) => setFieldValue("price", value)}
                                component={CustomInput}
                            />

                            <Field
                                name="color"
                                isRequired
                                label="Color"
                                placeholder='Color'
                                options={COLORS?.map((color: any) => ({
                                    title: color?.name,
                                    value: color?.value,
                                }))}
                                value={values.color}
                                onChange={(value: string) => setFieldValue("color", value)}
                                component={CustomSelect}
                            />

                            <div className="flex mx-2 gap-6 justify-start">
                                <div className="flex flex-col items-start">
                                    <Field
                                        label={`${t('primary_image')}`}
                                        name="primary_image"
                                        value={values?.primary_image}
                                        accept="image/*"
                                        preview={
                                            values?.primary_image
                                                ? process.env.NEXT_IMAGE_URL + values?.primary_image
                                                : ''
                                        }
                                        onChange={async (file: File | null) => {
                                            if (!file) return;

                                            const formData = new FormData();
                                            formData.append("file", file);

                                            const response: any = await uploadService.singleUpload(formData);
                                            if (response?.data.statusCode === HttpStatusCode.Success) {
                                                const uploadedPath = response.data.data.filePath;
                                                setFieldValue("primary_image", uploadedPath);
                                                toast.success(response?.data?.message);
                                            }
                                        }}
                                        component={CustomDropzoneInput}
                                    />
                                </div>

                                <div className="flex flex-col items-start">
                                    <Field
                                        label={`${t('secondary_image')}`}
                                        name="secondary_image"
                                        value={values?.secondary_image}
                                        accept="image/*"
                                        preview={
                                            values?.secondary_image
                                                ? process.env.NEXT_IMAGE_URL + values?.secondary_image
                                                : ''
                                        }
                                        onChange={async (file: File | null) => {
                                            if (!file) return;

                                            const formData = new FormData();
                                            formData.append("file", file);

                                            const response: any = await uploadService.singleUpload(formData);
                                            if (response?.data.statusCode === HttpStatusCode.Success) {
                                                const uploadedPath = response.data.data.filePath;
                                                setFieldValue("secondary_image", uploadedPath);
                                                toast.success(response?.data?.message);
                                            }
                                        }}
                                        component={CustomDropzoneInput}
                                    />
                                </div>
                            </div>

                        </ModalBody>
                        <ModalFooter>
                            <Button color="danger" variant="solid" onPress={handleDialogClose}>
                                {t('close')}
                            </Button>
                            <Button color="primary" variant="solid" type="submit">
                                {product?.id ? t('update') : t('add')}
                            </Button>
                        </ModalFooter>

                    </Form>
                );
            }}
        </Formik>

    );
};

export default AddUpdateProduct;
