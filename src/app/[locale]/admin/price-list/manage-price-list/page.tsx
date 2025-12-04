// "use client";

// import React from "react";
// import { useTranslations } from "next-intl";
// import { Button, Card, CardBody, CardHeader } from "@heroui/react";
// import priceListService from "@/services/price-list-service";
// import { HttpStatusCode } from "@/utils/enums";
// import toast from "react-hot-toast";
// import { useRouter, useParams } from "next/navigation";
// import LoaderSpinner from "@/components/LoaderSpinner";

// const ManagePriceListPage = () => {
//     const t = useTranslations();
//     const router = useRouter();
//     const params = useParams();

//     const [loading, setLoading] = React.useState(false);
//     const [items, setItems] = React.useState<Array<any>>([]);
//     const [page, setPage] = React.useState(1);
//     const [limit, setLimit] = React.useState(10);

//     const fetchLists = React.useCallback(async () => {
//         try {
//             setLoading(true);
//             const res: any = await priceListService.getAllPriceLists("", { page, limit });
//             debugger;
//             if (res?.data?.statusCode === HttpStatusCode.Success) {
//                 const data = res?.data?.data;
//                 const rows = Array.isArray(data?.rows) ? data.rows : Array.isArray(data) ? data : [];
//                 setItems(rows);
//             } else {
//                 toast.error(t("something_went_wrong"));
//             }
//         } catch (e) {
//             toast.error(t("something_went_wrong"));
//         } finally {
//             setLoading(false);
//         }
//     }, [page, limit, t]);

//     React.useEffect(() => {
//         fetchLists();
//     }, [fetchLists]);

//     const handleDelete = async (id: number) => {
//         try {
//             const res: any = await priceListService.deletePriceList(id);
//             if (res?.data?.statusCode === HttpStatusCode.Success) {
//                 toast.success(t("deleted_successfully"));
//                 fetchLists();
//             } else {
//                 toast.error(t("something_went_wrong"));
//             }
//         } catch (e) {
//             toast.error(t("something_went_wrong"));
//         }
//     };

//     const goToEdit = (id: number) => {
//         // Navigate to add-price-list with id param or a dedicated edit route
//         router.push(`/${params?.locale}/admin/price-list/add-price-list?id=${id}`);
//     };

//     return (
//         <div className="space-y-4">
//             <div className="flex items-center justify-between">
//                 <h1 className="text-2xl font-semibold">{t("manage_price_list") || "Manage Price List"}</h1>
//                 <Button color="primary" onClick={() => router.push(`/${params?.locale}/admin/price-list/add-price-list`)}>
//                     {t("add_new") || "Add New"}
//                 </Button>
//             </div>

//             {loading ? (
//                 <LoaderSpinner />
//                 // <p className="text-base text-gray-600">{t("loading") || "Loading..."}</p>
//             ) : items.length === 0 ? (
//                 <Card className="bg-white shadow-md">
//                     <CardBody>
//                         <p className="text-base text-gray-600">{t("no_records_found") || "No records found"}</p>
//                     </CardBody>
//                 </Card>
//             ) : (
//                 <div className="grid grid-cols-1 md:grid-cols-1 xl:grid-cols-1 gap-4">
//                     {items.map((item: any) => {
//                         const productName = item?.product?.name ?? item?.product_name ?? `#${item.id}`;
//                         const diagramUrl = item?.technical_diagram_url ? process.env.NEXT_IMAGE_URL + item?.technical_diagram_url : '';
//                         const dims = `${item?.carton_length ?? '-'} × ${item?.carton_width ?? '-'} × ${item?.carton_height ?? '-'} ${item?.unit ?? ''}`;
//                         const weights = `${t("net_weight") || 'Net'}: ${item?.net_weight ?? '-'} ${item?.net_weight_unit ?? ''} • ${t("gross_weight") || 'Gross'}: ${item?.gross_weight ?? '-'} ${item?.gross_weight_unit ?? ''}`;
//                         const priceList: Array<any> = Array.isArray(item?.priceList) ? item.priceList : [];
//                         const titleForType = (type: string) => {
//                             switch (type) {
//                                 case 'standard_finish': return 'PVDuv Standard Finishes';
//                                 case 'custom_finish': return 'PVDuv Custom Finishes';
//                                 case 'double_standard_finish': return 'Double Standard PVDuv Finishes';
//                                 case 'double_custom_finish': return 'Double Customised PVDuv Finishes';
//                                 default: return type;
//                             }
//                         };
//                         return (
//                             <Card key={item.id} className="bg-white shadow-md">
//                                 <CardHeader className="pb-2 border-b">
//                                     <div className="flex items-center justify-between w-full">
//                                         <p className="text-lg font-medium">{productName}</p>

//                                         <span className="text-sm text-gray-500">{dims}</span>
//                                         {/* Actions */}
//                                         <div className="flex gap-2 justify-end pt-2">
//                                             <Button size="sm" variant="flat" onClick={() => goToEdit(item.id)}>{t("edit") || "Edit"}</Button>
//                                             <Button size="sm" color="danger" variant="flat" onClick={() => handleDelete(item.id)}>
//                                                 {t("delete") || "Delete"}
//                                             </Button>
//                                         </div>
//                                     </div>
//                                 </CardHeader>
//                                 <CardBody className="space-y-3">
//                                     {/* Product summary */}
//                                     {/* {item?.product?.description && (
//                                         <p className="text-sm text-gray-700 line-clamp-3">{item.product.description}</p>
//                                     )} */}

//                                     {/* Diagram + weights */}
//                                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//                                         <div>
//                                             <p className="text-base font-semibold">{t("technical_diagram") || 'Technical Diagram'}</p>
//                                             {diagramUrl ? (
//                                                 <div className="space-y-2">
//                                                     {/* Thumbnail preview if image */}
//                                                     {/* {(() => {
//                                                         const isImg = typeof diagramUrl === 'string' && /\.(png|jpe?g|gif|webp|avif)$/i.test(diagramUrl);
//                                                         return isImg ? (
//                                                             <img
//                                                                 src={diagramUrl}
//                                                                 alt="Technical diagram"
//                                                                 className="w-full max-h-40 object-contain rounded border"
//                                                             />
//                                                         ) : null;
//                                                     })()} */}
//                                                     <a className="text-primary text-base" href={diagramUrl} target="_blank" rel="noreferrer">
//                                                         {t("view") || 'View'}
//                                                     </a>
//                                                 </div>
//                                             ) : (
//                                                 <span className="text-sm text-gray-500">{t("not_available") || 'N/A'}</span>
//                                             )}
//                                         </div>
//                                         <div>
//                                             <p className="text-base font-semibold">{t("weights") || 'Weights'}</p>
//                                             <p className="text-sm text-gray-700">{weights}</p>
//                                         </div>

//                                     </div>

//                                     {/* Prices */}
//                                     {priceList.length > 0 && (
//                                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                                             {priceList.map((pl) => (
//                                                 <div key={pl.id} className="rounded-md border p-4">
//                                                     <p className="text-lg font-semibold mb-2">{titleForType(pl.type)}</p>
//                                                     <div className="grid grid-cols-2 gap-4 text-base">
//                                                         <div className="rounded bg-gray-50 p-4">
//                                                             <p className="font-semibold mb-2">{t("price_per_piece") || 'Price per Piece'}</p>
//                                                             <p>{t("standard") || 'Standard'}: {pl.std_price_per_piece ?? '-'}</p>
//                                                             <p>500+ {t("pieces") || 'pcs'}: {pl.silver_price_per_piece ?? '-'}</p>
//                                                             <p>1000+ {t("pieces") || 'pcs'}: {pl.gold_price_per_piece ?? '-'}</p>
//                                                         </div>
//                                                         <div className="rounded bg-gray-50 p-4">
//                                                             <p className="font-semibold mb-2">{t("price_per_carton") || 'Price per Carton'}</p>
//                                                             <p>{t("standard") || 'Standard'}: {pl.std_price_per_carton ?? '-'}</p>
//                                                             <p>500+ {t("pieces") || 'pcs'}: {pl.silver_price_per_carton ?? '-'}</p>
//                                                             <p>1000+ {t("pieces") || 'pcs'}: {pl.gold_price_per_carton ?? '-'}</p>
//                                                         </div>
//                                                     </div>
//                                                 </div>
//                                             ))}
//                                         </div>
//                                     )}

//                                     {/* Actions */}
//                                     <div className="flex gap-2 justify-end pt-2">
//                                         <Button size="sm" variant="flat" onClick={() => goToEdit(item.id)}>{t("edit") || "Edit"}</Button>
//                                         <Button size="sm" color="danger" variant="flat" onClick={() => handleDelete(item.id)}>
//                                             {t("delete") || "Delete"}
//                                         </Button>
//                                     </div>
//                                 </CardBody>
//                             </Card>
//                         );
//                     })}
//                 </div>
//             )}
//         </div>
//     );
// };

// export default ManagePriceListPage;

"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { Button, Card, CardBody, CardHeader, Chip, Divider, Accordion, AccordionItem } from "@heroui/react";
import priceListService from "@/services/price-list-service";
import { HttpStatusCode } from "@/utils/enums";
import toast from "react-hot-toast";
import { useRouter, useParams } from "next/navigation";
import LoaderSpinner from "@/components/LoaderSpinner";
import ConfirmBox from "@/components/ConfirmBox";
import DialogForm from "@/components/DialogForm";
import ConfirmDialog from "@/components/ConfirmDialog";
import AddPriceListComponent from "../add-price-list/AddPriceList";
import { convertInchValue, convertlbhValue } from "@/utils/common-function";

const ManagePriceListPage = () => {
    const t = useTranslations();
    const router = useRouter();
    const params = useParams();

    const [loading, setLoading] = React.useState(false);
    const [items, setItems] = React.useState<Array<any>>([]);
    const [page, setPage] = React.useState(1);
    const [limit, setLimit] = React.useState(10);
    const [deleteOpen, setDeleteOpen] = React.useState(false);
    const [editOpen, setEditOpen] = React.useState(false);
    const [deleteId, setDeleteId] = React.useState<number | null>(null);
    const [editId, setEditId] = React.useState<number | null>(null);
    const currentRef = React.useRef<number | null>(null);
    const handleDeleteOpen = () => setDeleteOpen(true);
    const handleDeleteClose = () => setDeleteOpen(false);

    const handleEditOpen = () => setEditOpen(true);
    const handleEditClose = () => setEditOpen(false);

    const fetchLists = React.useCallback(async () => {
        try {
            setLoading(true);
            const res: any = await priceListService.getAllPriceLists("", { page, limit });
            if (res?.data?.statusCode === HttpStatusCode.Success) {
                const data = res?.data?.data;
                const rows = Array.isArray(data?.rows) ? data.rows : Array.isArray(data) ? data : [];
                setItems(rows);
            } else {
                toast.error(t("something_went_wrong"));
            }
        } catch (e) {
            toast.error(t("something_went_wrong"));
        } finally {
            setLoading(false);
        }
    }, [page, limit, t]);

    React.useEffect(() => {
        fetchLists();
    }, [fetchLists]);

    const handleDelete = async () => {
        if (!deleteId) return;
        try {
            const res: any = await priceListService.deletePriceList(Number(deleteId));
            if (res?.data?.statusCode === HttpStatusCode.Success) {
                toast.success(t("deleted_successfully"));
                fetchLists();
                setDeleteId(null);
                handleDeleteClose();
            } else {
                toast.error(t("something_went_wrong"));
            }
        } catch (e) {
            toast.error(t("something_went_wrong"));
        }
    };

    const goToEdit = (id: number) => {
        router.push(`/${params?.locale}/admin/price-list/add-price-list?id=${id}`);
    };

    const titleForType = (type: string) => {
        switch (type) {
            case 'standard_finish': return 'PVDuv Standard Finishes';
            case 'custom_finish': return 'PVDuv Custom Finishes';
            case 'double_standard_finish': return 'Double Standard PVDuv Finishes';
            case 'double_custom_finish': return 'Double Customised PVDuv Finishes';
            default: return type;
        }
    };

    const getTypeColor = (type: string) => {
        switch (type) {
            case 'standard_finish': return 'primary';
            case 'custom_finish': return 'secondary';
            case 'double_standard_finish': return 'success';
            case 'double_custom_finish': return 'warning';
            default: return 'default';
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4">
            <div className="max-w-7xl mx-auto space-y-4">
                {/* Header */}
                <div className="flex items-center justify-between bg-white rounded-lg shadow-sm p-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">{t("manage_price_list") || "Manage Price List"}</h1>
                        <p className="text-gray-500 text-sm mt-1">{items.length} {t("items") || "items"} total</p>
                    </div>
                    <Button
                        color="primary"
                        size="md"
                        className="font-semibold"
                        onClick={() => router.push(`/${params?.locale}/admin/price-list/add-price-list`)}
                    >
                        + {t("add_new") || "Add New"}
                    </Button>
                </div>

                {/* Content */}
                {loading ? (
                    <div className="flex items-center justify-center py-12">
                        <LoaderSpinner />
                    </div>
                ) : items.length === 0 ? (
                    <Card className="bg-white shadow-sm">
                        <CardBody className="py-12 text-center">
                            <p className="text-base text-gray-500">{t("no_records_found") || "No records found"}</p>
                        </CardBody>
                    </Card>
                ) : (
                    <div className="price-list-accordion">
                        <Accordion
                            variant="splitted"
                            selectionMode="multiple"
                            defaultExpandedKeys={items.map((item: any) => String(item.id))}
                            itemClasses={{
                                base: "shadow-md hover:shadow-lg transition-shadow duration-300 mb-3 overflow-visible",
                                title: "text-md font-bold text-gray-900",
                                trigger:
                                    "flex w-full px-6 py-4 bg-gradient-to-r from-blue-100 to-indigo-100 " +
                                    "data-[hover=true]:from-blue-200 data-[hover=true]:to-indigo-200 rounded-t-2xl",
                                content: "px-6 pb-4 pt-4 bg-white rounded-b-2xl",
                                indicator: "text-gray-700"
                            }}
                            className="
                            !px-0
                            [&_div[data-slot='base']]:!px-0 
                            [&_button[data-slot='trigger']]:!px-0

                            /* IMPORTANT → Fix internal alignment */
                            [&_button[data-slot='trigger']>div]:justify-center
                        "
                        >
                            {items.map((item: any) => {
                                const productName = item?.product?.name ?? item?.product_name ?? `Product #${item.id}`;
                                const diagramUrl = item?.technical_diagram_url ? process.env.NEXT_IMAGE_URL + item?.technical_diagram_url : '';
                                const priceList: Array<any> = Array.isArray(item?.priceList) ? item.priceList : [];

                                return (
                                    <AccordionItem
                                        key={item.id}
                                        aria-label={productName}
                                        title={
                                            <div className="flex w-full items-center justify-between gap-4 px-4">

                                                {/* LEFT — Product name */}
                                                <div className="flex-shrink-0">
                                                    <h3 className="text-lg font-bold text-gray-900">{productName}</h3>
                                                </div>

                                                {/* CENTER — Size Display */}
                                                <div className="flex-shrink-0 flex flex-col items-center px-6 py-2 rounded-3xl bg-white/80 backdrop-blur-sm shadow-sm border border-gray-200">
                                                    <span className="font-bold text-gray-900 text-base tracking-wide">
                                                        {convertlbhValue(item.size.length, item.size.width, item.size.height)}
                                                    </span>
                                                    <span className="text-xs text-gray-600 mt-0.5">
                                                        {convertInchValue(item.size.length, item.size.width, item.size.height)}
                                                    </span>
                                                </div>

                                                {/* RIGHT — Buttons */}
                                                <div className="flex gap-3 flex-shrink-0">
                                                    <Button
                                                        size="md"
                                                        variant="flat"
                                                        className="bg-blue-50 hover:bg-blue-100 text-blue-700 font-medium"
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            currentRef.current = item;
                                                            handleEditOpen();
                                                        }}
                                                    >
                                                        {t("edit") || "Edit"}
                                                    </Button>

                                                    <Button
                                                        size="md"
                                                        variant="flat"
                                                        className="bg-red-50 hover:bg-red-100 text-red-600 font-medium"
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            setDeleteId(item.id);
                                                            handleDeleteOpen();
                                                        }}
                                                    >
                                                        {t("delete") || "Delete"}
                                                    </Button>
                                                </div>
                                            </div>
                                        }
                                    >
                                        <div className="space-y-4 pt-4">
                                            {/* Specifications Grid with Image */}
                                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">

                                                {/* Left: Specifications */}
                                                <div className="h-full ">
                                                    <div className="bg-white rounded-lg border-2 border-gray-200 p-4 h-full">
                                                        <h3 className="text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                                                            <span className="text-lg">📏</span>
                                                            {t("specifications") || "Specifications"}
                                                        </h3>

                                                        <div className="space-y-3 mt-12">

                                                            {/* Dimensions */}
                                                            <div className="bg-gray-50 p-3 rounded-lg border border-gray-200 flex justify-between items-center">
                                                                <span className="text-sm text-gray-600 font-medium">
                                                                    {t("dimensions") || "Dimensions"}
                                                                </span>
                                                                <span className="text-sm font-bold text-gray-900">
                                                                    {item?.carton_length ?? '-'} × {item?.carton_width ?? '-'} × {item?.carton_height ?? '-'} {item?.unit ?? 'mm'}
                                                                </span>
                                                            </div>

                                                            {/* Net Weight */}
                                                            <div className="bg-green-50 p-3 rounded-lg border border-green-200 flex justify-between items-center">
                                                                <span className="text-sm text-gray-600 font-medium">
                                                                    {t("net_weight") || "Net Weight"}
                                                                </span>
                                                                <span className="text-sm font-bold text-green-700">
                                                                    {item?.net_weight ?? '-'} {item?.net_weight_unit ?? 'kg'}
                                                                </span>
                                                            </div>

                                                            {/* Gross Weight */}
                                                            <div className="bg-purple-50 p-3 rounded-lg border border-purple-200 flex justify-between items-center">
                                                                <span className="text-sm text-gray-600 font-medium">
                                                                    {t("gross_weight") || "Gross Weight"}
                                                                </span>
                                                                <span className="text-sm font-bold text-purple-700">
                                                                    {item?.gross_weight ?? '-'} {item?.gross_weight_unit ?? 'kg'}
                                                                </span>
                                                            </div>

                                                        </div>

                                                    </div>
                                                </div>

                                                {/* Right: Technical Diagram */}
                                                <div className="bg-white rounded-lg border-2 border-gray-200 p-4 h-full">
                                                    <h3 className="text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                                                        <span className="text-lg">📐</span>
                                                        {t("technical_diagram") || "Technical Diagram"}
                                                    </h3>

                                                    {diagramUrl ? (
                                                        <a href={diagramUrl} target="_blank" rel="noreferrer" className="block group">
                                                            <div className="relative rounded-lg border-2 border-gray-300 bg-gray-50 p-2 h-full">
                                                                <img
                                                                    src={diagramUrl}
                                                                    alt="Technical Diagram"
                                                                    className="w-full h-48 object-contain cursor-pointer hover:opacity-80 transition-opacity"
                                                                    onClick={() => window.open(diagramUrl, '_blank')}
                                                                />
                                                            </div>
                                                        </a>
                                                    ) : (
                                                        <div className="w-full h-48 flex flex-col items-center justify-center bg-gray-100 rounded-lg border-2 border-dashed border-gray-300">
                                                            <span className="text-4xl mb-2">📋</span>
                                                            <span className="text-sm text-gray-500 font-medium">
                                                                {t("no_diagram_available") || "No Diagram Available"}
                                                            </span>
                                                        </div>
                                                    )}
                                                </div>

                                            </div>



                                            <Divider />

                                            {/* Price Lists */}
                                            {priceList.length > 0 && (
                                                <div>
                                                    <h3 className="text-lg font-bold text-gray-900 mb-3">
                                                        💰 {t("pricing") || "Pricing"}
                                                    </h3>
                                                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                                                        {priceList.map((pl) => (
                                                            <div
                                                                key={pl.id}
                                                                className="rounded-lg border-2 overflow-hidden hover:shadow-md transition-shadow duration-300"
                                                            >
                                                                {/* Price Type Header */}
                                                                <div className="bg-gradient-to-r from-gray-900 to-gray-700 p-3">
                                                                    <p className="text-white font-bold text-base">
                                                                        {titleForType(pl.type)}
                                                                    </p>
                                                                </div>

                                                                {/* Pricing Grid */}
                                                                <div className="p-3 bg-white grid grid-cols-1 md:grid-cols-2 gap-3">

                                                                    {/* Per Piece Pricing */}
                                                                    <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
                                                                        <p className="font-bold text-blue-900 mb-2 text-sm flex items-center gap-1">
                                                                            <span>📦</span>
                                                                            {t("price_per_piece") || "Price per Piece"}
                                                                        </p>
                                                                        <div className="space-y-1 text-sm">
                                                                            <div className="flex justify-between items-center">
                                                                                <span className="text-gray-600">{t("standard") || "Standard"}:</span>
                                                                                <span className="font-bold text-gray-900">
                                                                                    ${pl.std_price_per_piece ?? '-'}
                                                                                </span>
                                                                            </div>
                                                                            <div className="flex justify-between items-center">
                                                                                <span className="text-gray-600">500+ {t("pieces") || "pcs"}:</span>
                                                                                <span className="font-bold text-green-600">
                                                                                    ${pl.silver_price_per_piece ?? '-'}
                                                                                </span>
                                                                            </div>
                                                                            <div className="flex justify-between items-center">
                                                                                <span className="text-gray-600">1000+ {t("pieces") || "pcs"}:</span>
                                                                                <span className="font-bold text-purple-600">
                                                                                    ${pl.gold_price_per_piece ?? '-'}
                                                                                </span>
                                                                            </div>
                                                                        </div>
                                                                    </div>

                                                                    {/* Per Carton Pricing */}
                                                                    <div className="bg-green-50 rounded-lg p-3 border border-green-200">
                                                                        <p className="font-bold text-green-900 mb-2 text-sm flex items-center gap-1">
                                                                            <span>📦</span>
                                                                            {t("price_per_carton") || "Price per Carton"}
                                                                        </p>
                                                                        <div className="space-y-1 text-sm">
                                                                            <div className="flex justify-between items-center">
                                                                                <span className="text-gray-600">{t("standard") || "Standard"}:</span>
                                                                                <span className="font-bold text-gray-900">
                                                                                    ${pl.std_price_per_carton ?? '-'}
                                                                                </span>
                                                                            </div>
                                                                            <div className="flex justify-between items-center">
                                                                                <span className="text-gray-600">500+ {t("pieces") || "pcs"}:</span>
                                                                                <span className="font-bold text-green-600">
                                                                                    ${pl.silver_price_per_carton ?? '-'}
                                                                                </span>
                                                                            </div>
                                                                            <div className="flex justify-between items-center">
                                                                                <span className="text-gray-600">1000+ {t("pieces") || "pcs"}:</span>
                                                                                <span className="font-bold text-purple-600">
                                                                                    ${pl.gold_price_per_carton ?? '-'}
                                                                                </span>
                                                                            </div>
                                                                        </div>
                                                                    </div>

                                                                </div>

                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </AccordionItem>
                                );
                            })}
                        </Accordion>
                    </div>
                )}
            </div>

            {/* <ConfirmBox
                title={t('confirm_delete')}
                message={t('are_you_sure_delete', { item: t('sidebar_product') })}
                openDialog={deleteOpen}
                handleDialogClose={() => setDeleteOpen(false)}
                handleSuccess={handleDelete}
            /> */}
            <DialogForm
                size="xl"
                openDialog={deleteOpen}
                handleDialogClose={handleDeleteClose}
                bodyContent={
                    <ConfirmDialog
                        title={t('confirm_delete')}
                        message={t('are_you_sure_delete', { item: t('sidebar_product') })}
                        confirmLabel={t('delete')}
                        cancelLabel={t('cancel')}
                        onConfirm={handleDelete}
                        onCancel={handleDeleteClose}
                    />
                }
            />

            <DialogForm
                size="5xl"
                openDialog={editOpen}
                handleDialogClose={handleEditClose}
                bodyContent={
                    <AddPriceListComponent
                        data={currentRef.current}
                        handleClose={handleEditClose}
                        fetchList={fetchLists}
                    />
                }
            />
        </div>
    );
};

export default ManagePriceListPage; 