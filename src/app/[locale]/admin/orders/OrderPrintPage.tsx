import React from 'react';
import { IOrderTableRow } from './page';
import { useTranslations } from 'next-intl';

interface OrderPrintPageProps {
    order: IOrderTableRow | null;
}

const OrderPrintPage: React.FC<OrderPrintPageProps> = ({ order }) => {
    const t = useTranslations();
    const user = order?.user;

    const handlePrint = () => {
        // Hide all other content and show only print content
        const printContent = document.getElementById('print-content');
        const originalContent = document.body.innerHTML;

        if (printContent) {
            document.body.innerHTML = printContent.outerHTML;
            window.print();
            document.body.innerHTML = originalContent;
            window.location.reload(); // Reload to restore event handlers
        }
    };

    return (
        <div className="w-full bg-white">
            {/* Print Button - Hidden when printing */}

            {/* Print Content */}
            <div id="print-content" className="w-full max-w-none mx-auto p-6 print:p-4">
                {/* Header with Print Button */}
                <div className="relative mb-6 print:mb-4 pb-3 print:pb-2 border-b-2 border-black">
                    {/* Print Button - Top Right Corner */}
                    <div className="absolute top-0 right-0 print:hidden">
                        <button
                            onClick={handlePrint}
                            className="bg-blue-600 cursor-pointer text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
                        >
                            {t('print')}
                        </button>
                    </div>

                    {/* Centered Order Details */}
                    <div className="text-center">
                        <h3 className="text-2xl print:text-xl font-bold mb-2 print:mb-1 text-black">
                            {t('order')} {t('details')}
                        </h3>
                        <p className="text-lg print:text-base font-semibold text-black">
                            {t('order')} #{order?.order_number}
                        </p>
                        <p className="text-sm print:text-xs text-black">
                            {t('date')}: {order?.createdAt}
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-12 gap-5 print:gap-3 mb-5">

                    {/* Customer Information – 8 columns */}
                    {user && (
                        <div className="col-span-12 md:col-span-8 border border-black rounded print:rounded-none p-4 print:p-3">
                            <h3 className="text-lg print:text-base font-bold mb-3 print:mb-2 text-black border-b border-black pb-2 print:pb-1">
                                {t('customer_details')}
                            </h3>

                            <div className="grid grid-cols-2 gap-4 print:gap-2 text-sm print:text-xs">
                                <div>
                                    <p className="mb-1">
                                        <span className="font-semibold text-black">{t('customer_name')}:</span>
                                        <span className="text-black"> {user.first_name} {user.last_name}</span>
                                    </p>
                                    <p className="mb-1">
                                        <span className="font-semibold text-black">{t('email')}:</span>
                                        <span className="text-black"> {user.email}</span>
                                    </p>
                                    <p className="mb-1">
                                        <span className="font-semibold text-black">{t('phone')}:</span>
                                        <span className="text-black"> +{user.country_code} {user.phone_number}</span>
                                    </p>
                                </div>

                                <div>
                                    <p className="mb-1">
                                        <span className="font-semibold text-black">{t('location')}:</span>
                                        <span className="text-black"> {user.city}, {user.province}, {user.country}</span>
                                    </p>
                                    <p className="mb-1">
                                        <span className="font-semibold text-black">Address:</span>
                                        <span className="text-black">
                                            {user.address_line1}
                                            {user.address_line2 && <>, {user.address_line2}</>}
                                        </span>
                                    </p>
                                    <p className="mb-1">
                                        <span className="font-semibold text-black">Zip Code:</span>
                                        <span className="text-black"> {user.zip}</span>
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Order Information – 4 columns */}
                    <div className="col-span-12 md:col-span-4 border border-black rounded print:rounded-none p-4 print:p-3">
                        <h3 className="text-lg print:text-base font-bold mb-3 print:mb-2 text-black border-b border-black pb-2 print:pb-1">
                            Order Information
                        </h3>

                        <div className="grid grid-cols-1 gap-3 text-sm print:text-xs">
                            <p>
                                <span className="font-semibold text-black">{t('status')}:</span>
                                <span className="text-black"> {order?.status}</span>
                            </p>

                            <p>
                                <span className="font-semibold text-black">{t('payment_status')}:</span>
                                <span className="text-black"> {order?.payment_status}</span>
                            </p>

                            <p>
                                <span className="font-semibold text-black">{t('grace_period')}:</span>
                                <span className="text-black"> {order?.grace_period || '-'}</span>
                            </p>
                        </div>
                    </div>

                </div>


                {/* Order Items Card */}
                <div className="mb-5 print:mb-3 border border-black rounded print:rounded-none p-4 print:p-3">
                    <h3 className="text-lg print:text-base font-bold mb-3 print:mb-2 text-black border-b border-black pb-2 print:pb-1">
                        {t('order_items')}
                    </h3>
                    <div className="space-y-3 print:space-y-2">
                        {order?.order_items?.map((item, index) => (
                            <div key={index} className="border border-gray-300 rounded print:rounded-none p-3 print:p-2 bg-gray-50 print:bg-white">
                                <div className="grid grid-cols-3 gap-3 print:gap-2 text-sm print:text-xs">
                                    <div>
                                        <p className="font-medium text-gray-600 print:text-black">{t('sidebar_product')}</p>
                                        <p className="font-semibold text-black">{item.product || 'N/A'}</p>
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-600 print:text-black">{t('finish')}</p>
                                        <p className="text-black">{item.finish || 'N/A'}</p>
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-600 print:text-black">{t('size')}</p>
                                        <p className="text-black">{item.size || 'N/A'}</p>
                                    </div>
                                    {/* <div>
                                        <p className="font-medium text-gray-600 print:text-black">{t('price_per_piece')}</p>
                                        <p className="font-semibold text-black">${item.price_per_piece || 'N/A'}</p>
                                    </div>   */}
                                    <div>
                                        <p className="font-medium text-gray-600 print:text-black">{t('pieces_per_carton')}</p>
                                        <p className="text-black">{item.pieces_per_box || 'N/A'}</p>
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-600 print:text-black">{t('carton_quantity')}</p>
                                        <p className="text-black">{item.quantity || 'N/A'}</p>
                                    </div>
                                    {/* <div>
                                        <p className="font-medium text-gray-600 print:text-black">{t('carton_price')}</p>
                                        <p className="font-semibold text-black">${item.box_price || 'N/A'}</p>
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-600 print:text-black">{t('total_cartons_price')}</p>
                                        <p className="font-bold text-black">${item.total_boxes_price || 'N/A'}</p>
                                    </div> */}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Order Summary */}
                {/* <div className="border-t-2 border-black pt-4 print:pt-3">
                    <div className="flex justify-end">
                        <div className="w-80 print:w-64">
                            <div className="space-y-2 print:space-y-1 text-sm print:text-xs">
                                <div className="flex justify-between">
                                    <span className="text-black">{t('subtotal')}:</span>
                                    <span className="font-semibold text-black">${Number(order?.sub_total)?.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-black">{t('discount')}:</span>
                                    <span className="font-semibold text-black">-${Number(order?.discount)?.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between border-t border-black pt-2 print:pt-1 text-base print:text-sm font-bold">
                                    <span className="text-black">{t('final_total')}:</span>
                                    <span className="text-black">${Number(order?.total)?.toFixed(2)}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div> */}

                {/* Footer */}
                <div className="text-center pt-3 print:pt-2 border-t border-black text-xs print:text-xs text-black mt-4 print:mt-3">
                    <p>Generated on: {new Date().toLocaleDateString()}</p>
                </div>
            </div>

            {/* Print Styles */}
            <style jsx global>{`
                @media print {
                    * {
                        box-sizing: border-box !important;
                    }
                    
                    body {
                        background: white !important;
                        color: black !important;
                        font-family: Arial, sans-serif !important;
                        font-size: 10pt !important;
                        line-height: 1.2 !important;
                        margin: 0 !important;
                        padding: 0 !important;
                    }
                    
                    @page {
                        margin: 0.3in !important;
                        size: A4 !important;
                        background: white !important;
                    }
                    
                    /* Hide everything except print content */
                    body > *:not(#print-content) {
                        display: none !important;
                    }
                    
                    #print-content {
                        display: block !important;
                        width: 100% !important;
                        max-width: none !important;
                        margin: 0 !important;
                        padding: 0.2in !important;
                        background: white !important;
                        color: black !important;
                    }
                    
                    .print\\:hidden {
                        display: none !important;
                    }
                    
                    .print\\:p-4 {
                        padding: 6pt !important;
                    }
                    
                    .print\\:p-3 {
                        padding: 4pt !important;
                    }
                    
                    .print\\:p-2 {
                        padding: 3pt !important;
                    }
                    
                    .print\\:mb-4 {
                        margin-bottom: 8pt !important;
                    }
                    
                    .print\\:mb-3 {
                        margin-bottom: 6pt !important;
                    }
                    
                    .print\\:mb-2 {
                        margin-bottom: 4pt !important;
                    }
                    
                    .print\\:mb-1 {
                        margin-bottom: 2pt !important;
                    }
                    
                    .print\\:pb-2 {
                        padding-bottom: 4pt !important;
                    }
                    
                    .print\\:pb-1 {
                        padding-bottom: 2pt !important;
                    }
                    
                    .print\\:pt-3 {
                        padding-top: 6pt !important;
                    }
                    
                    .print\\:pt-2 {
                        padding-top: 4pt !important;
                    }
                    
                    .print\\:pt-1 {
                        padding-top: 2pt !important;
                    }
                    
                    .print\\:mt-3 {
                        margin-top: 6pt !important;
                    }
                    
                    .print\\:space-y-2 > * + * {
                        margin-top: 4pt !important;
                    }
                    
                    .print\\:space-y-1 > * + * {
                        margin-top: 2pt !important;
                    }
                    
                    .print\\:gap-2 {
                        gap: 4pt !important;
                    }
                    
                    .print\\:gap-3 {
                        gap: 6pt !important;
                    }
                    
                    .print\\:w-64 {
                        width: 16rem !important;
                    }
                    
                    .print\\:text-xl {
                        font-size: 14pt !important;
                        font-weight: bold !important;
                    }
                    
                    .print\\:text-base {
                        font-size: 10pt !important;
                    }
                    
                    .print\\:text-sm {
                        font-size: 9pt !important;
                    }
                    
                    .print\\:text-xs {
                        font-size: 8pt !important;
                    }
                    
                    .print\\:rounded-none {
                        border-radius: 0 !important;
                    }
                    
                    /* Ensure all text is black */
                    h1, h2, h3, p, span, div {
                        color: black !important;
                        background: transparent !important;
                    }
                    
                    /* Borders */
                    .border-black,
                    .border-b,
                    .border-b-2,
                    .border-t,
                    .border-t-2,
                    .border {
                        border-color: black !important;
                    }
                    
                    .border-b-2 {
                        border-bottom: 1.5pt solid black !important;
                    }
                    
                    .border-b {
                        border-bottom: 0.5pt solid black !important;
                    }
                    
                    .border-t-2 {
                        border-top: 1.5pt solid black !important;
                    }
                    
                    .border-t {
                        border-top: 0.5pt solid black !important;
                    }
                    
                    .border {
                        border: 0.5pt solid black !important;
                    }
                    
                    /* Typography */
                    .font-bold {
                        font-weight: bold !important;
                    }
                    
                    .font-semibold {
                        font-weight: 600 !important;
                    }
                    
                    .font-medium {
                        font-weight: 500 !important;
                    }
                    
                    /* Layout */
                    .text-center {
                        text-align: center !important;
                    }
                    
                    .w-full {
                        width: 100% !important;
                    }
                    
                    .w-80 {
                        width: 20rem !important;
                    }
                    
                    .max-w-none {
                        max-width: none !important;
                    }
                    
                    .grid {
                        display: grid !important;
                    }
                    
                    .grid-cols-2 {
                        grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
                    }
                    
                    .grid-cols-3 {
                        grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
                    }
                    
                    .grid-cols-4 {
                        grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
                    }
                    
                    .grid-cols-12 {
                        grid-template-columns: repeat(12, minmax(0, 1fr)) !important;
                    }
                    
                    .col-span-12 {
                        grid-column: span 12 / span 12 !important;
                    }
                    
                    .col-span-8 {
                        grid-column: span 8 / span 8 !important;
                    }
                    
                    .col-span-4 {
                        grid-column: span 4 / span 4 !important;
                    }
                    
                    .gap-4 {
                        gap: 8pt !important;
                    }
                    
                    .gap-3 {
                        gap: 6pt !important;
                    }
                    
                    .gap-2 {
                        gap: 4pt !important;
                    }
                    
                    .flex {
                        display: flex !important;
                    }
                    
                    .justify-between {
                        justify-content: space-between !important;
                    }
                    
                    .justify-end {
                        justify-content: flex-end !important;
                    }
                    
                    /* Spacing */
                    .mb-6 {
                        margin-bottom: 12pt !important;
                    }
                    
                    .mb-5 {
                        margin-bottom: 10pt !important;
                    }
                    
                    .mb-4 {
                        margin-bottom: 8pt !important;
                    }
                    
                    .mb-3 {
                        margin-bottom: 6pt !important;
                    }
                    
                    .mb-2 {
                        margin-bottom: 4pt !important;
                    }
                    
                    .mb-1 {
                        margin-bottom: 2pt !important;
                    }
                    
                    .p-6 {
                        padding: 12pt !important;
                    }
                    
                    .p-4 {
                        padding: 8pt !important;
                    }
                    
                    .p-3 {
                        padding: 6pt !important;
                    }
                    
                    .pb-4 {
                        padding-bottom: 8pt !important;
                    }
                    
                    .pb-3 {
                        padding-bottom: 6pt !important;
                    }
                    
                    .pb-2 {
                        padding-bottom: 4pt !important;
                    }
                    
                    .pt-4 {
                        padding-top: 8pt !important;
                    }
                    
                    .pt-3 {
                        padding-top: 6pt !important;
                    }
                    
                    .pt-2 {
                        padding-top: 4pt !important;
                    }
                    
                    .mt-4 {
                        margin-top: 8pt !important;
                    }
                    
                    .space-y-3 > * + * {
                        margin-top: 6pt !important;
                    }
                    
                    .space-y-2 > * + * {
                        margin-top: 4pt !important;
                    }
                    
                    /* Page breaks */
                    h1, h2, h3 {
                        page-break-after: avoid !important;
                    }
                    
                    .border {
                        page-break-inside: avoid !important;
                    }
                    
                    /* Compact text */
                    .text-2xl {
                        font-size: 16pt !important;
                    }
                    
                    .text-xl {
                        font-size: 14pt !important;
                    }
                    
                    .text-lg {
                        font-size: 12pt !important;
                    }
                    
                    .text-base {
                        font-size: 10pt !important;
                    }
                    
                    .text-sm {
                        font-size: 9pt !important;
                    }
                    
                    .text-xs {
                        font-size: 8pt !important;
                    }
                }
            `}</style>
        </div>
    );
};

export default OrderPrintPage;