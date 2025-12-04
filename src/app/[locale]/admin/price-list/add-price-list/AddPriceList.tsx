"use client";

import React, { useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { Formik, Form, Field } from 'formik';
import { Button, Card, CardBody, CardHeader, Accordion, AccordionItem } from '@heroui/react';
import { CustomSelect, CustomTextArea, CustomInput } from '@/FormikFields';
import toast from 'react-hot-toast';
import productService from '@/services/product-service';
import sizeService from '@/services/size-service';
import { HttpStatusCode } from '@/utils/enums';
import CustomDropzoneInput from '@/FormikFields/CustomDropzoneInput';
import * as Yup from 'yup';
import uploadService from '@/services/upload-service';
import priceListService from '@/services/price-list-service';

type PriceListFormValues = Record<string, any>;

type Props = {
    data?: any;
    handleClose?: () => void;
    fetchList?: () => void;
};
const AddPriceListComponent = ({ data, handleClose, fetchList }: Props) => {
    console.log("🚀 ~ AddPriceListComponent ~ data:", data)
    const t = useTranslations();

    const [products, setProducts] = React.useState<Array<any>>([]);
    const [sizes, setSizes] = React.useState<Array<any>>([]);


    const standardPrice = data ? data.priceList.find((p: any) => p.type === 'standard_finish') : null;
    const customPrice = data ? data.priceList.find((p: any) => p.type === 'custom_finish') : null;
    const doubleStandardPrice = data ? data.priceList.find((p: any) => p.type === 'double_standard_finish') : null;
    const doubleCustomPrice = data ? data.priceList.find((p: any) => p.type === 'double_custom_finish') : null;


    const initialValues: PriceListFormValues = {
        product_id: data && data.product_id ? String(data.product_id) : '',
        size_id: data && data.size_id ? String(data.size_id) : '',
        technical_diagram: data && data.technical_diagram_url ? data.technical_diagram_url : '',
        carton_length_mm: data && data.carton_length ? Number(data.carton_length) : '',
        carton_width_mm: data && data.carton_width ? Number(data.carton_width) : '',
        carton_height_mm: data && data.carton_height ? Number(data.carton_height) : '',
        quantity_per_carton: data && data.qty_per_carton ? Number(data.qty_per_carton) : '100',
        net_weight_kg: data && data.net_weight ? Number(data.net_weight) : '',
        gross_weight_kg: data && data.gross_weight ? Number(data.gross_weight) : '',
        price: {
            pvduv_standard: {
                piece: {
                    standard: standardPrice ? Number(standardPrice?.std_price_per_piece) || '' : '',
                    pcs500: standardPrice ? Number(standardPrice?.silver_price_per_piece) || '' : '',
                    pcs1000: standardPrice ? Number(standardPrice?.gold_price_per_piece) || '' : '',
                },
                carton: {
                    standard: standardPrice ? Number(standardPrice?.std_price_per_carton) || '' : '',
                    pcs500: standardPrice ? Number(standardPrice?.silver_price_per_carton) || '' : '',
                    pcs1000: standardPrice ? Number(standardPrice?.gold_price_per_carton) || '' : '',
                },
            },
            pvduv_custom: {
                piece: {
                    standard: customPrice ? Number(customPrice?.std_price_per_piece) || '' : '',
                    pcs500: customPrice ? Number(customPrice?.silver_price_per_piece) || '' : '',
                    pcs1000: customPrice ? Number(customPrice?.gold_price_per_piece) || '' : ''
                },
                carton: {
                    standard: customPrice ? Number(customPrice?.std_price_per_carton) || '' : '',
                    pcs500: customPrice ? Number(customPrice?.silver_price_per_carton) || '' : '',
                    pcs1000: customPrice ? Number(customPrice?.gold_price_per_carton) || '' : ''
                },
            },
            double_standard: {
                piece: {
                    standard: doubleStandardPrice ? Number(doubleStandardPrice?.std_price_per_piece) || '' : '',
                    pcs500: doubleStandardPrice ? Number(doubleStandardPrice?.silver_price_per_piece) || '' : '',
                    pcs1000: doubleStandardPrice ? Number(doubleStandardPrice?.gold_price_per_piece) || '' : ''
                },
                carton: {
                    standard: doubleStandardPrice ? Number(doubleStandardPrice?.std_price_per_carton) || '' : '',
                    pcs500: doubleStandardPrice ? Number(doubleStandardPrice?.silver_price_per_carton) || '' : '',
                    pcs1000: doubleStandardPrice ? Number(doubleStandardPrice?.gold_price_per_carton) || '' : ''
                },
            },
            double_customized: {
                piece: {
                    standard: doubleCustomPrice ? Number(doubleCustomPrice?.std_price_per_piece) || '' : '',
                    pcs500: doubleCustomPrice ? Number(doubleCustomPrice?.silver_price_per_piece) || '' : '',
                    pcs1000: doubleCustomPrice ? Number(doubleCustomPrice?.gold_price_per_piece) || '' : ''
                },
                carton: {
                    standard: doubleCustomPrice ? Number(doubleCustomPrice?.std_price_per_carton) || '' : '',
                    pcs500: doubleCustomPrice ? Number(doubleCustomPrice?.silver_price_per_carton) || '' : '',
                    pcs1000: doubleCustomPrice ? Number(doubleCustomPrice?.gold_price_per_carton) || '' : ''
                },
            },
        }
    };
    console.log("🚀 ~ AddPriceListComponent ~ initialValues:", initialValues)

    // Yup validation schema
    const numberRequired = (field: string) => Yup.number()
        .typeError('Must be a number')
        .min(0, 'Must be greater than or equal to 0')
        .transform((value, originalValue) => {
            return originalValue === '' || originalValue === null ? undefined : value;
        })
        .required(`${field} is required`);
    const priceTierSchema = Yup.object({
        standard: numberRequired('Standard price'),
        pcs500: numberRequired('Price for 500 pcs'),
        pcs1000: numberRequired('Price for 1000 pcs'),
    });

    const pieceOrCartonSchema = Yup.object({
        piece: priceTierSchema,
        carton: priceTierSchema,
    });

    const validationSchema = Yup.object({
        product_id: Yup.mixed().required('Product is required'),
        size_id: Yup.mixed().required('Size is required'),
        technical_diagram: Yup.string().required('Technical diagram is required'),
        carton_length_mm: numberRequired('Carton length'),
        carton_width_mm: numberRequired('Carton width'),
        carton_height_mm: numberRequired('Carton height'),
        quantity_per_carton: Yup.number()
            .typeError('Must be a number')
            .integer('Must be an integer')
            .min(0, 'Must be greater than or equal to 0')
            .transform((val, orig) => (orig === '' || orig === null ? undefined : val))
            .required('Quantity per carton is required'),
        net_weight_kg: numberRequired('Net weight'),
        gross_weight_kg: numberRequired('Gross weight'),
        price: Yup.object({
            pvduv_standard: pieceOrCartonSchema,
            pvduv_custom: pieceOrCartonSchema,
            double_standard: pieceOrCartonSchema,
            double_customized: pieceOrCartonSchema,
        }),
    });

    React.useEffect(() => {
        (async () => {
            try {
                // Fetch products (simple first page; adjust if needed)
                const res: any = await productService.getAllProducts('', { limit: 100, page: 1 });
                if (res?.data?.statusCode === HttpStatusCode.Success) {
                    setProducts(res?.data?.data?.rows || res?.data?.data || []);
                }
            } catch (e) {
                // Fallback: leave empty
            }
        })();
    }, []);

    useEffect(() => {
        if (data && data.product_id) {
            fetchSizes(data.product_id);
        }
    }, [data]);

    const fetchSizes = React.useCallback(async (product_id?: string | number) => {
        try {
            const response: any = await sizeService.getAllSizes(product_id ? { product_id } : {});
            if (response?.data?.statusCode === HttpStatusCode.Success) {
                setSizes(response?.data?.data || []);
            }
        } catch (e) {
            console.log("🚀 ~ AddPriceListComponent ~ e:", e)
        }
    }, []);

    const handleSubmit = async (values: PriceListFormValues, { setSubmitting, resetForm }: any) => {
        console.log("🚀 ~ handleSubmit ~ values:", values)
        console.log("🚀 ~ handleSubmit ~ Number(values.size_id[0]):", Number(values.size_id[0]))
        const payload = {
            product_id: Number(values.product_id[0]),
            size_id: Number(values.size_id[0]),
            technical_diagram_url: values.technical_diagram,
            carton_length: Number(values.carton_length_mm),
            carton_width: Number(values.carton_width_mm),
            carton_height: Number(values.carton_height_mm),
            unit: "mm",
            net_weight: Number(values.net_weight_kg),
            net_weight_unit: "kg",
            gross_weight: Number(values.gross_weight_kg),
            gross_weight_unit: "kg",
            priceList: [
                {
                    type: "standard_finish",
                    std_price_per_piece: Number(values.price.pvduv_standard.piece.standard),
                    silver_price_per_piece: Number(values.price.pvduv_standard.piece.pcs500),
                    gold_price_per_piece: Number(values.price.pvduv_standard.piece.pcs1000),
                    std_price_per_carton: Number(values.price.pvduv_standard.carton.standard),
                    silver_price_per_carton: Number(values.price.pvduv_standard.carton.pcs500),
                    gold_price_per_carton: Number(values.price.pvduv_standard.carton.pcs1000)
                },
                {
                    type: "custom_finish",
                    std_price_per_piece: Number(values.price.pvduv_custom.piece.standard),
                    silver_price_per_piece: Number(values.price.pvduv_custom.piece.pcs500),
                    gold_price_per_piece: Number(values.price.pvduv_custom.piece.pcs1000),
                    std_price_per_carton: Number(values.price.pvduv_custom.carton.standard),
                    silver_price_per_carton: Number(values.price.pvduv_custom.carton.pcs500),
                    gold_price_per_carton: Number(values.price.pvduv_custom.carton.pcs1000)
                },
                {
                    type: "double_standard_finish",
                    std_price_per_piece: Number(values.price.double_standard.piece.standard),
                    silver_price_per_piece: Number(values.price.double_standard.piece.pcs500),
                    gold_price_per_piece: Number(values.price.double_standard.piece.pcs1000),
                    std_price_per_carton: Number(values.price.double_standard.carton.standard),
                    silver_price_per_carton: Number(values.price.double_standard.carton.pcs500),
                    gold_price_per_carton: Number(values.price.double_standard.carton.pcs1000)
                },
                {
                    type: "double_custom_finish",
                    std_price_per_piece: Number(values.price.double_customized.piece.standard),
                    silver_price_per_piece: Number(values.price.double_customized.piece.pcs500),
                    gold_price_per_piece: Number(values.price.double_customized.piece.pcs1000),
                    std_price_per_carton: Number(values.price.double_customized.carton.standard),
                    silver_price_per_carton: Number(values.price.double_customized.carton.pcs500),
                    gold_price_per_carton: Number(values.price.double_customized.carton.pcs1000)
                }
            ]
        }

        if (data && data.id) {
            try { 
                console.log('Submit Price List (payload):', payload);
                const response: any = await priceListService.updatePriceList(data.id, payload)
                // debugger;
                if (response?.data?.statusCode === HttpStatusCode.Success) {
                    toast.success(t('saved_successfully'));
                    resetForm();
                    handleClose && handleClose();
                    fetchList && fetchList();
                }
            } catch (e) {
                toast.error(t('something_went_wrong'));
            } finally {
                setSubmitting(false);
            }
        } else {

            try {
                console.log('Submit Price List (payload):', payload);
                const response: any = await priceListService.addPriceList(payload)
                if (response?.data?.statusCode === HttpStatusCode.Success) {
                    toast.success(t('saved_successfully'));
                    resetForm();
                }
                resetForm()
            } catch (e) {
                toast.error(t('something_went_wrong'));
            } finally {
                setSubmitting(false);
            }
        }

    };

    return (
        <Card className="shadow-none border-none bg-white">
            <CardHeader className="pb-2 border-b px-6 pt-4">
                <p className="text-xl font-semibold">{t('add_price_list')}</p>
            </CardHeader>
            <CardBody className="pt-4 px-6 pb-6">
                <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={handleSubmit} onReset={() => { }}>
                    {({ handleSubmit, resetForm, isSubmitting, values, setFieldValue, errors }) => {
                        return (
                            <Form onSubmit={handleSubmit} noValidate>
                                {/* Row 1: Product and Size selection */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <Field
                                        label={t('select_product') || t('sidebar_product')}
                                        placeholder={t('select_product') || t('sidebar_product')}
                                        name="product_id"
                                        value={values.product_id}
                                        component={CustomSelect}
                                        options={products.map((p: any) => ({ title: p.name, value: String(p.id) }))}
                                        onChange={async (val: string) => {
                                            await setFieldValue('product_id', val);
                                            await setFieldValue('size_id', '');
                                            await fetchSizes(val);
                                        }}
                                        className="form-input w-full"
                                    />
                                    {/* {JSON.stringify(sizes.map((s: any) => ({
                                        // title: s.height ? `${s.length} x ${s.width} x ${s.height}` : `${s.length} x ${s.width}`, 
                                        value: String(s.id)
                                    })))} */}
                                    <Field
                                        label={t('select_size')}
                                        placeholder={t('select_size')}
                                        name="size_id"
                                        value={values.size_id}
                                        component={CustomSelect}
                                        options={sizes.map((size: any) => ({
                                            title: size.height ? `${size.length} x ${size.width} x ${size.height}` : `${size.length} x ${size.width}`,
                                            value: String(size.id),
                                        }))}
                                        onChange={(val: string) => setFieldValue('size_id', val)}
                                        className="form-input w-full"
                                    />
                                </div>

                                {/* Meta fields removed as requested */}

                                {/* Finishes as individual Accordions with pricing inputs */}
                                <div className="mt-4 price-list-accordion">
                                    <Accordion
                                        variant="bordered"
                                        selectionMode="multiple"
                                        defaultExpandedKeys={["pvduv_standard", "pvduv_custom", "double_standard", "double_customized"]}
                                        itemClasses={{
                                            content: "p-0 m-0",     // removes big body padding
                                            base: "p-0",
                                            trigger: "py-2",
                                            title: "py-2"
                                        }}
                                    >
                                        {[
                                            { key: 'pvduv_standard', title: 'PVDuv Standard Finishes' },
                                            { key: 'pvduv_custom', title: 'PVDuv Custom Finishes' },
                                            { key: 'double_standard', title: 'Double Standard PVDuv Finishes' },
                                            { key: 'double_customized', title: 'Double Customised PVDuv Finishes' },
                                        ].map((f: any) => (

                                            <AccordionItem key={f.key} aria-label={f.key} title={f.title}>
                                                <div className="space-y-2 pt-0">
                                                    <div className="rounded-md bg-white border p-2">
                                                        <p className="text-sm font-medium mb-1">{t('price_per_piece')} (USD)</p>
                                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                                                            {/* {JSON.stringify(`price.${f.key}.piece.standard`)} */}
                                                            <Field
                                                                type="number"
                                                                step="0.01"
                                                                label={`${t('standard')}`}
                                                                placeholder="0.00"
                                                                name={`price.${f.key}.piece.standard`}
                                                                value={values.price[f.key].piece.standard}
                                                                onChange={(value: any) => {
                                                                    console.log("🚀 ~ AddPriceListComponent ~ e:", value)
                                                                    setFieldValue(`price.${f.key}.piece.standard`, value);
                                                                    const valueInInt = Number(value);

                                                                    const sil_price = (valueInInt * 0.80).toFixed(2); // 20% discount for 500+
                                                                    setFieldValue(`price.${f.key}.piece.pcs500`, sil_price);
                                                                    const gold_price = (valueInInt * 0.70).toFixed(2); // 30% discount for 1000+
                                                                    setFieldValue(`price.${f.key}.piece.pcs1000`, gold_price);
                                                                }}
                                                                component={CustomInput}
                                                            />
                                                            <div>
                                                                <Field
                                                                    type="number"
                                                                    step="0.01"
                                                                    disabled
                                                                    label={`500+ ${t('pieces')}`}
                                                                    placeholder="0.00"
                                                                    onChange={(value: any) => {
                                                                        console.log("🚀 ~ AddPriceListComponent ~ e:", value)
                                                                        setFieldValue(`price.${f.key}.piece.pcs500`, value);
                                                                    }}
                                                                    name={`price.${f.key}.piece.pcs500`}
                                                                    value={values.price[f.key].piece.pcs500}
                                                                    component={CustomInput}
                                                                />
                                                                <p className="text-[11px] text-gray-500 mt-1">MOQ: 1000 pcs</p>
                                                            </div>
                                                            <div>
                                                                <Field
                                                                    type="number"
                                                                    step="0.01"
                                                                    disabled
                                                                    label={`1000+ ${t('pieces')}`}
                                                                    placeholder="0.00"
                                                                    onChange={(value: any) => {
                                                                        console.log("🚀 ~ AddPriceListComponent ~ e:", value)
                                                                        setFieldValue(`price.${f.key}.piece.pcs1000`, value);
                                                                    }}
                                                                    name={`price.${f.key}.piece.pcs1000`}
                                                                    value={values.price[f.key].piece.pcs1000}
                                                                    component={CustomInput}
                                                                />
                                                                <p className="text-[11px] text-gray-500 mt-1">MOQ: 1000 pcs</p>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div className="rounded-md bg-white border p-2">
                                                        <p className="text-sm font-medium mb-1">{t('price_per_carton')} (USD)</p>
                                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                                                            <div>
                                                                <Field
                                                                    type="number"
                                                                    step="0.01"
                                                                    label={`${t('standard')}`}
                                                                    placeholder="0.00"
                                                                    onChange={(value: any) => {
                                                                        console.log("🚀 ~ AddPriceListComponent ~ e:", value)
                                                                        setFieldValue(`price.${f.key}.carton.standard`, value);

                                                                        const valueInInt = Number(value);

                                                                        const sil_price = (valueInInt * 0.80).toFixed(2); // 20% discount for 500+
                                                                        setFieldValue(`price.${f.key}.carton.pcs500`, sil_price);

                                                                        const gold_price = (valueInInt * 0.70).toFixed(2); // 30% discount for 1000+
                                                                        setFieldValue(`price.${f.key}.carton.pcs1000`, gold_price);

                                                                    }}
                                                                    name={`price.${f.key}.carton.standard`}
                                                                    value={values.price[f.key].carton.standard}
                                                                    component={CustomInput}
                                                                />
                                                                <p className="text-[11px] text-gray-500 mt-1">MOQ: 1000 pcs</p>
                                                            </div>
                                                            <div>
                                                                <Field
                                                                    type="number"
                                                                    step="0.01"
                                                                    disabled
                                                                    label={`500+ ${t('pieces')}`}
                                                                    placeholder="0.00"
                                                                    onChange={(value: any) => {
                                                                        console.log("🚀 ~ AddPriceListComponent ~ e:", value)
                                                                        setFieldValue(`price.${f.key}.carton.pcs500`, value);
                                                                    }}
                                                                    name={`price.${f.key}.carton.pcs500`}
                                                                    value={values.price[f.key].carton.pcs500}
                                                                    component={CustomInput}
                                                                />
                                                                <p className="text-[11px] text-gray-500 mt-1">MOQ: 1000 pcs</p>
                                                            </div>
                                                            <div>
                                                                <Field
                                                                    type="number"
                                                                    step="0.01"
                                                                    disabled
                                                                    label={`1000+ ${t('pieces')}`}
                                                                    placeholder="0.00"
                                                                    onChange={(value: any) => {
                                                                        console.log("🚀 ~ AddPriceListComponent ~ e:", value)
                                                                        setFieldValue(`price.${f.key}.carton.pcs1000`, value);
                                                                    }}
                                                                    name={`price.${f.key}.carton.pcs1000`}
                                                                    value={values.price[f.key].carton.pcs1000}
                                                                    component={CustomInput}
                                                                />
                                                                <p className="text-[11px] text-gray-500 mt-1">MOQ: 1000 pcs</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </AccordionItem>
                                        ))}
                                    </Accordion>
                                </div>

                                {/* Technical Diagram + Logistic Information side-by-side */}
                                <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-4">
                                    {/* Technical Diagram */}
                                    <div>
                                        <p className="font-semibold mb-2">{t('technical_diagram') || 'Technical Diagram'}</p>
                                        {/* <p>{process.env.NEXT_IMAGE_URL + values?.technical_diagram}</p> */}
                                        <Field
                                            // label={`${t('technical_diagram')}`}
                                            name="technical_diagram"
                                            value={values?.technical_diagram}
                                            accept="image/*"
                                            preview={
                                                values?.technical_diagram
                                                    ? process.env.NEXT_IMAGE_URL + values?.technical_diagram
                                                    : ''
                                            }
                                            onChange={async (file: File | null) => {
                                                if (!file) return;

                                                const formData = new FormData();
                                                formData.append("file", file);
                                                const response: any = await uploadService.singleUpload(formData);
                                                if (response?.data.statusCode === HttpStatusCode.Success) {
                                                    const uploadedPath = response.data.data.filePath;
                                                    setFieldValue("technical_diagram", uploadedPath);
                                                    toast.success(response?.data?.message);
                                                }
                                            }}
                                            component={CustomDropzoneInput}
                                        />
                                    </div>

                                    {/* Logistic Information */}
                                    <div>
                                        <p className="font-semibold mb-2">{t('logistic_information') || 'Logistic Information'}</p>
                                        <div className="rounded-md bg-white border p-2">
                                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-2">
                                                <Field
                                                    type="number"
                                                    step="1"
                                                    label={(t('carton_length') || 'Carton length') + ' (mm)'}
                                                    placeholder="200"
                                                    value={values.carton_length_mm}
                                                    onChange={(value: any) => {
                                                        console.log("🚀 ~ AddPriceListComponent ~ e:", value)
                                                        setFieldValue(`carton_length_mm`, value);
                                                    }}
                                                    name="carton_length_mm"
                                                    component={CustomInput}
                                                />
                                                <Field
                                                    type="number"
                                                    step="1"
                                                    label={(t('carton_width') || 'Carton width') + ' (mm)'}
                                                    placeholder="200"
                                                    onChange={(value: any) => {
                                                        console.log("🚀 ~ AddPriceListComponent ~ e:", value)
                                                        setFieldValue(`carton_width_mm`, value);
                                                    }}
                                                    name="carton_width_mm"
                                                    value={values.carton_width_mm}
                                                    component={CustomInput}
                                                />
                                                <Field
                                                    type="number"
                                                    step="1"
                                                    label={(t('carton_height') || 'Carton height') + ' (mm)'}
                                                    placeholder="150"
                                                    name="carton_height_mm"
                                                    value={values.carton_height_mm}
                                                    onChange={(value: any) => {
                                                        console.log("🚀 ~ AddPriceListComponent ~ e:", value)
                                                        setFieldValue(`carton_height_mm`, value);
                                                    }}
                                                    component={CustomInput}
                                                />
                                            </div>
                                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-2 mt-2">
                                                <Field
                                                    type="number"
                                                    step="1"
                                                    label={t('quantity_per_carton') || 'Quantity per carton'}
                                                    placeholder="100"
                                                    value={values.quantity_per_carton}
                                                    name="quantity_per_carton"
                                                    onChange={(value: any) => {
                                                        console.log("🚀 ~ AddPriceListComponent ~ e:", value)
                                                        setFieldValue(`quantity_per_carton`, value);
                                                    }}
                                                    component={CustomInput}
                                                />
                                                <Field
                                                    type="number"
                                                    step="0.01"
                                                    label={(t('net_weight') || 'Net weight') + ' (kg)'}
                                                    placeholder="14"
                                                    value={values.net_weight_kg}
                                                    name="net_weight_kg"
                                                    onChange={(value: any) => {
                                                        console.log("🚀 ~ AddPriceListComponent ~ e:", value)
                                                        setFieldValue(`net_weight_kg`, value);
                                                    }}
                                                    component={CustomInput}
                                                />
                                                <Field
                                                    type="number"
                                                    step="0.01"
                                                    label={(t('gross_weight') || 'Gross weight') + ' (kg)'}
                                                    placeholder="10"
                                                    value={values.gross_weight_kg}
                                                    name="gross_weight_kg"
                                                    onChange={(value: any) => {
                                                        console.log("🚀 ~ AddPriceListComponent ~ e:", value)
                                                        setFieldValue(`gross_weight_kg`, value);
                                                    }}
                                                    component={CustomInput}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex justify-end gap-2 mt-6">
                                    <Button
                                        type="reset"
                                        variant="flat"
                                        className="text-black"
                                        onClick={() => resetForm()}
                                    >
                                        {t('clear')}
                                    </Button>
                                    <Button
                                        type="submit"
                                        color="primary"
                                        isDisabled={isSubmitting}
                                    >
                                        {t('save')}
                                    </Button>
                                </div>
                            </Form>
                        );
                    }}
                </Formik>
            </CardBody>
        </Card>
    );
};

export default AddPriceListComponent;