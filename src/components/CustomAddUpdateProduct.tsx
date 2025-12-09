'use client'
import CustomSelect from '@/components/CustomSelect';
import { CustomInput, CustomTextArea } from '@/FormikFields';
import CustomDropzoneInput from '@/FormikFields/CustomDropzoneInput';
import uploadService from '@/services/upload-service';
import { HttpStatusCode } from '@/utils/enums';
import { Button, ModalBody, ModalFooter } from '@heroui/react';
import { Field, Form, Formik } from 'formik';
import { useTranslations } from 'next-intl';
import React from 'react';
import toast from 'react-hot-toast';
import * as Yup from "yup";

interface ProductFormValues {
    name: string;
    description: string;
    price: string | number;
    color: Array<string | number>;
    primary_image: string | null;
    secondary_image: string | null;
}

interface ProductFormProps {
    product?: any; // Existing product data for edit mode
    onSubmit: (values: ProductFormValues) => Promise<void>; // Custom submit handler
    handleDialogClose: () => void;
    colors?: Array<any>; // Optional custom colors
    showColorField?: boolean; // Toggle color field visibility
    additionalFields?: React.ReactNode; // Allow custom fields to be added
    customValidationSchema?: any; // Optional custom validation
    imageUrlPrefix?: string; // For preview URLs
}

const CustomAddUpdateProduct: React.FC<ProductFormProps> = ({ 
    product, 
    handleDialogClose, 
    onSubmit,
    colors,
    showColorField = true,
    additionalFields,
    customValidationSchema,
    imageUrlPrefix = process.env.NEXT_IMAGE_URL
}) => {
    const t = useTranslations();
    

    const DEFAULT_COLORS = [
        { id: 1, name: 'GREEN-01', color_id: 'GREEN-01' },
        { id: 2, name: 'GREEN-02', color_id: 'GREEN-02' },
        { id: 3, name: 'GREEN-03', color_id: 'GREEN-03' },
    ];

    const colorOptions = colors || DEFAULT_COLORS;
    console.log("🚀 ~ CustomAddUpdateProduct ~ colorOptions:", colorOptions)

    const initialState: ProductFormValues = {
        name: "",
        description: "",
        price: "",
        color: [],
        primary_image: null,
        secondary_image: null,
    };
    
    // const selectedColor = colorOptions.find((color: any) => color.id === product.color_id);
    console.log("🚀 ~ CustomAddUpdateProduct ~ product:", product)
    // console.log("🚀 ~ CustomAddUpdateProduct ~ selectedColor:", selectedColor)

    

    const getData = (): ProductFormValues => {
        if (product) {            
            return {
                name: product.name || "",
                description: product.description || "",
                price: product.price || "",
                color: product.color_id ? [String(product.color_id)] : [],
                primary_image: product.primary_image || null,
                secondary_image: product.secondary_image || null,
            };
        }
        return initialState;
    };    

    const handleFormSubmit = async (values: ProductFormValues) => {
        try {
            await onSubmit(values);
        } catch (error) {
            console.error('Form submission error:', error);
            toast.error(t('error_occurred') || 'An error occurred');
        }
    };

    const defaultValidationSchema = Yup.object().shape({
        name: Yup.string()
            .required(t('validation_required'))
            .min(3, t('validation_min', { min: 3 })),
        description: Yup.string()
            .required(t('validation_required'))
            .min(10, t('validation_min', { min: 10 })),
        price: Yup.number()
            .required(t('validation_required'))
            .positive(t('validation_positive')),
        ...(showColorField && {
            color: Yup.array()
                .of(Yup.string())
                .min(1, "Select at least one Color"),
        }),
        primary_image: Yup.string()
            .required(t('validation_required')),
        secondary_image: Yup.string()
            .required(t('validation_required')),
    });

    const validationSchema = customValidationSchema || defaultValidationSchema;

    const handleImageUpload = async (
        file: File | null, 
        setFieldValue: (field: string, value: any) => void,
        fieldName: string
    ) => {
        if (!file) return;

        const formData = new FormData();
        formData.append("file", file);

        try {
            const response: any = await uploadService.singleUpload(formData);
            if (response?.data.statusCode === HttpStatusCode.Success) {
                const uploadedPath = response.data.data.filePath;
                setFieldValue(fieldName, uploadedPath);
                toast.success(response?.data?.message);
            }
        } catch (error) {
            console.error('Upload error:', error);
            toast.error(t('upload_failed') || 'Upload failed');
        }
    };

    return (
        <Formik
            initialValues={getData()}
            onSubmit={handleFormSubmit}
            validationSchema={validationSchema}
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
                                label={t('description')}
                                name="description"
                                value={values?.description}
                                onChange={(value: string) => setFieldValue("description", value)}
                                component={CustomTextArea}
                            />

                            <Field
                                label={t('price')}
                                type="number"
                                name="price"
                                value={values?.price}
                                onChange={(value: string) => setFieldValue("price", value)}
                                component={CustomInput}
                            />
                            {showColorField && (
                                <Field
                                    name="color"
                                    isRequired
                                    label="Color"
                                    placeholder='Color'
                                    options={colorOptions?.map((color: any) => ({
                                        title: color?.name,
                                        value: String(color?.color_id ?? color?.id ?? ''),
                                    }))}
                                    value={values.color}
                                    onChange={(value: any) => setFieldValue("color", value)}
                                    component={CustomSelect}
                                />
                            )}

                            {additionalFields}

                            <div className="flex mx-2 gap-6 justify-start">
                                <div className="flex flex-col items-start">
                                    <Field
                                        label={t('primary_image')}
                                        name="primary_image"
                                        value={values?.primary_image}
                                        accept="image/*"
                                        preview={
                                            values?.primary_image
                                                ? imageUrlPrefix + values?.primary_image
                                                : ''
                                        }
                                        onChange={(file: File | null) => 
                                            handleImageUpload(file, setFieldValue, "primary_image")
                                        }
                                        component={CustomDropzoneInput}
                                    />
                                </div>

                                <div className="flex flex-col items-start">
                                    <Field
                                        label={t('secondary_image')}
                                        name="secondary_image"
                                        value={values?.secondary_image}
                                        accept="image/*"
                                        preview={
                                            values?.secondary_image
                                                ? imageUrlPrefix + values?.secondary_image
                                                : ''
                                        }
                                        onChange={(file: File | null) => 
                                            handleImageUpload(file, setFieldValue, "secondary_image")
                                        }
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

export default CustomAddUpdateProduct;