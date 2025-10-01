import { Card, CardBody, ModalBody } from "@heroui/react";
import React from "react";

interface ResellerDetailPageProps {
    reseller?: any;
}

const ResellerDetailPage: React.FC<ResellerDetailPageProps> = ({ reseller }) => {
    return (
        <ModalBody className="pb-6">
            <Card className="shadow-[0px_0px_20px_0px_#e3facc]">
                <CardBody className="p-4">
                    <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div className="space-y-1">
                            <label className="text-md font-medium text-gray-600">First Name</label>
                            <p className="text-gray-900">{reseller?.first_name || 'N/A'}</p>
                        </div>
                        <div className="space-y-1">
                            <label className="text-md font-medium text-gray-600">Last Name</label>
                            <p className="text-gray-900">{reseller?.last_name || 'N/A'}</p>
                        </div>
                        {reseller?.email &&
                            <div className="space-y-1">
                                <label className="text-md font-medium text-gray-600">Email</label>
                                <p className="text-gray-900 break-all">{reseller?.email || 'N/A'}</p>
                            </div>
                        }
                        {reseller?.phone_number &&
                            <div className="space-y-1">
                                <label className="text-md font-medium text-gray-600">Phone</label>
                                <p className="text-gray-900 break-all">{reseller?.phone_number || 'N/A'}</p>
                            </div>
                        }
                        <div className="space-y-1">
                            <label className="text-md font-medium text-gray-600">Address Line 1</label>
                            <p className="text-gray-900">{reseller?.address_line1 || 'N/A'}</p>
                        </div>
                        <div className="space-y-1">
                            <label className="text-md font-medium text-gray-600">Address Line 2</label>
                            <p className="text-gray-900">{reseller?.address_line2 || 'N/A'}</p>
                        </div>

                        <div className="space-y-1">
                            <label className="text-md font-medium text-gray-600">Province</label>
                            <p className="text-gray-900">{reseller?.province || 'N/A'}</p>
                        </div>
                        <div className="space-y-1">
                            <label className="text-md font-medium text-gray-600">City</label>
                            <p className="text-gray-900">{reseller?.city || 'N/A'}</p>
                        </div>

                        <div className="space-y-1">
                            <label className="text-md font-medium text-gray-600">Country</label>
                            <p className="text-gray-900">{reseller?.country || 'N/A'}</p>
                        </div>
                        <div className="space-y-1">
                            <label className="text-md font-medium text-gray-600">Zip Code</label>
                            <p className="text-gray-900">{reseller?.zip_code || 'N/A'}</p>
                        </div>
                    </div>
                </CardBody>
            </Card>
        </ModalBody>
    );
};

export default ResellerDetailPage;