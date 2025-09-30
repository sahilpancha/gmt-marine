import React from 'react';
import { Button, Modal, ModalContent, ModalHeader, ModalBody, ModalFooter } from '@heroui/react';
import { Field, Form, Formik } from 'formik';
import toast from 'react-hot-toast';
import { CustomInput, CustomTextArea } from '@/FormikFields';
import CustomFileInput from '@/FormikFields/CustomFIleInput';
import { ProductSchema } from '@/Schema/product';
import axios from 'axios';
import uploadService from '@/services/upload-service';
import { HttpStatusCode } from '@/utils/enums';
import productService from '@/services/product-service';
import CustomDropzoneInput from '@/FormikFields/CustomDropzoneInput';

interface ProductFormProps {
    product: any;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onProductAdd?: () => void;
    refetch?: () => void;

}

const AddUpdateProduct: React.FC<ProductFormProps> = ({ product, open, onOpenChange, onProductAdd, refetch }) => {
    console.log("🚀 ~ AddUpdateProduct ~ product:", product)
    const initialState: any = {
        name: "",
        description: "",
        price: "",
        primaryImage: null,
        secondaryImage: null,
    };

    const newProduct = { ...product };
    const getData = () => (product ? newProduct : initialState);

    const handleSubmit = async (value: any) => {
        const dataToSave: any = {
            name: value?.name,
            description: value?.description,
            price: parseFloat(value?.price) || 0,
            primaryImage: value?.primaryImage,
            secondaryImage: value?.secondaryImage,
        }

        console.log("dataToSave", dataToSave);
        if (product && product.id) {
            const response: any = await productService.updateProduct(Number(product.id), dataToSave);
            if (response?.data.statusCode === HttpStatusCode.Success) {
                toast.success("Product Updated successfully");
                console.log("🚀 ~ response:", response);
                refetch?.();
                onOpenChange(false);
            }
        } else {

            const response: any = await productService.addProduct(dataToSave);
            if (response?.data.statusCode === HttpStatusCode.Success) {
                toast.success("Product Added successfully");
                console.log("🚀 ~ response:", response);
                refetch?.();
                onOpenChange(false);
            }
        }

    };

    return (
        <Modal isOpen={open} onOpenChange={onOpenChange} size="lg">
            <ModalContent>
                {(close) => (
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
                                    <ModalHeader>{product?.id ? "Update Product" : "Add Product"}</ModalHeader>
                                    <ModalBody className="flex flex-col gap-4 max-h-[70vh] overflow-y-auto">

                                        {/* Product Name */}
                                        <Field
                                            label="Product Name"
                                            type="text"
                                            name="name"
                                            value={values?.name}
                                            onChange={(value: string) => setFieldValue("name", value)}
                                            component={CustomInput}
                                        />

                                        {/* Description */}
                                        <Field
                                            label="Description"
                                            name="description"
                                            value={values?.description}
                                            onChange={(value: string) => setFieldValue("description", value)}
                                            component={CustomTextArea}
                                        />

                                        {/* Price */}
                                        <Field
                                            label="Price"
                                            type="number"
                                            name="price"
                                            value={values?.price}
                                            onChange={(value: string) => setFieldValue("price", value)}
                                            component={CustomInput}
                                        />

                                        <div className="flex mx-2 gap-2 justify-end">

                                        {/* Primary Image */}
                                        <Field
                                            label="Primary Image"
                                            name="primaryImage"
                                            value={values?.primaryImage}
                                            accept="image/*"
                                            preview={process.env.NEXT_IMAGE_URL + values?.primaryImage}
                                            onChange={async (file: File | null) => {
                                                if (!file) return;

                                                const formData = new FormData();
                                                formData.append("file", file);

                                                const response: any = await uploadService.singleUpload(formData);
                                                if (response?.data.statusCode === HttpStatusCode.Success) {
                                                    const uploadedPath = response.data.data.filePath; // make sure backend returns this
                                                    console.log("🚀 ~ uploadedPath:", uploadedPath)
                                                    setFieldValue("primaryImage", uploadedPath);
                                                    toast.success(response?.data?.message);

                                                    console.log("🚀 ~ response:", response);
                                                }
                                            }}
                                            component={CustomDropzoneInput}
                                        />


                                        {/* Secondary Image */}
                                        <Field
                                            label="Secondary Image"
                                            name="secondaryImage"
                                            value={values?.secondaryImage}
                                            accept="image/*"
                                            preview={process.env.NEXT_IMAGE_URL + values?.secondaryImage}
                                            onChange={async (file: File | null) => {
                                                if (!file) return;

                                                const formData = new FormData();
                                                formData.append("file", file);

                                                const response: any = await uploadService.singleUpload(formData);
                                                if (response?.data.statusCode === HttpStatusCode.Success) {
                                                    const uploadedPath = response.data.data.filePath;
                                                    console.log("🚀 ~ uploadedPath:", uploadedPath)
                                                    setFieldValue("secondaryImage", uploadedPath);
                                                    toast.success(response?.data?.message);

                                                    console.log("🚀 ~ response:", response);
                                                }
                                            }}
                                            component={CustomDropzoneInput}
                                        />
                                        </div>

                                        <div className="flex mx-2 gap-2 justify-end">
                                            <Button color="danger" variant="solid" onPress={close}>
                                                Close
                                            </Button>
                                            <Button color="primary" variant="solid" type="submit">
                                                {product?.id ? "Update" : "Add"}
                                            </Button>
                                        </div>
                                    </ModalBody>
                                </Form>
                            );
                        }}
                    </Formik>
                )}
            </ModalContent>
        </Modal>
    );
};

export default AddUpdateProduct;
