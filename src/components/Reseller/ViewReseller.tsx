import { Button, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, Card, CardBody } from "@heroui/react";
import React from "react";

interface ViewBrokerProps {
    title: string;
    message?: string;
    reseller?: any;
    resellerId?: any;
    openViewDialog?: boolean;
    handleSuccess?: () => void;
    handleViewDialogClose?: () => void;
}

const ViewReseller: React.FC<ViewBrokerProps> = ({
    title,
    message,
    openViewDialog,
    reseller,
    resellerId,
    handleViewDialogClose
}) => {
    console.log("🚀 ~ ViewReseller ~ reseller:", reseller)

    const selectedReseller = reseller?.find((b: any) => b.id === resellerId);
    console.log("🚀 ~ ViewBroker ~ builder:", selectedReseller)

    const formatDate = (dateString: string) => {
        if (!dateString) return 'N/A';
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };
    const BROKER_STATUS_COLORS: Record<
        string,
        { bg: string; text: string; label: string }
    > = {
        active: { bg: "bg-yellow-100", text: "text-yellow-800", label: "Active" },
        inactive: { bg: "bg-blue-100", text: "text-blue-800", label: "Inactive" }
    };

    const config = BROKER_STATUS_COLORS[selectedReseller?.status] ?? {
        bg: "bg-gray-100",
        text: "text-gray-800",
        label: "Unknown",
    };
    console.log("🚀 ~ ViewReseller ~ config:", config)

    if (!selectedReseller) {
        return (
            <Modal
                backdrop="blur"
                size="2xl"
                isOpen={openViewDialog}
                onClose={handleViewDialogClose}
            >
                <ModalContent>
                    <ModalHeader>{title}</ModalHeader>
                    <ModalBody>
                        <p>Loading Reseller details...</p>
                    </ModalBody>
                    <ModalFooter>
                        <Button color="danger" variant="solid" onClick={handleViewDialogClose}>
                            Close
                        </Button>
                    </ModalFooter>
                </ModalContent>
            </Modal>
        );
    }

    return (
        <Modal
            backdrop="blur"
            size="5xl"
            isOpen={openViewDialog}
            onClose={handleViewDialogClose}
            scrollBehavior="inside"
            motionProps={{
                variants: {
                    enter: {
                        y: 0,
                        opacity: 1,
                        transition: {
                            duration: 0.3,
                            ease: "easeOut",
                        },
                    },
                    exit: {
                        y: -20,
                        opacity: 0,
                        transition: {
                            duration: 0.2,
                            ease: "easeIn",
                        },
                    },
                }
            }}
        >
            <ModalContent>
                <ModalHeader className="flex flex-col gap-1 pb-4">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                        <h2 className="text-xl font-bold">{title}</h2>
                        <div className="flex gap-2">

                            <span
                                className={`px-3 py-1 text-sm font-medium rounded-full ${config.bg} ${config.text}`}
                            >
                                {config.label}
                            </span>
                        </div>
                    </div>
                </ModalHeader>

                <ModalBody className="py-0 max-h-[70vh] overflow-y-auto">
                    {message && (
                        <div className="mb-4 p-3 bg-blue-50 rounded-lg">
                            <p className="text-sm text-blue-700">{message}</p>
                        </div>
                    )}

                    <div className="space-y-6">
                        {/* Personal Information */}
                        <Card className="shadow-md">
                            <CardBody className="p-4">
                                {/* <h3 className="text-xl font-semibold text-gray-800 mb-4">Personal Details</h3> */}
                                <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-md font-medium text-gray-600">First Name</label>
                                        <p className="text-gray-900">{selectedReseller.first_name || 'N/A'}</p>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-md font-medium text-gray-600">Last Name</label>
                                        <p className="text-gray-900">{selectedReseller.last_name || 'N/A'}</p>
                                    </div>
                                    {selectedReseller.email &&
                                        <div className="space-y-1">
                                            <label className="text-md font-medium text-gray-600">Email</label>
                                            <p className="text-gray-900 break-all">{selectedReseller.email || 'N/A'}</p>
                                        </div>
                                    }
                                    {selectedReseller.phone_number &&
                                        <div className="space-y-1">
                                            <label className="text-md font-medium text-gray-600">Phone</label>
                                            <p className="text-gray-900 break-all">{selectedReseller.phone_number || 'N/A'}</p>
                                        </div>
                                    }
                                    <div className="space-y-1">
                                        <label className="text-md font-medium text-gray-600">Address Line 1</label>
                                        <p className="text-gray-900">{selectedReseller.address_line1 || 'N/A'}</p>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-md font-medium text-gray-600">Address Line 2</label>
                                        <p className="text-gray-900">{selectedReseller.address_line2 || 'N/A'}</p>
                                    </div>

                                    <div className="space-y-1">
                                        <label className="text-md font-medium text-gray-600">Province</label>
                                        <p className="text-gray-900">{selectedReseller.province || 'N/A'}</p>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-md font-medium text-gray-600">City</label>
                                        <p className="text-gray-900">{selectedReseller.city || 'N/A'}</p>
                                    </div>

                                    <div className="space-y-1">
                                        <label className="text-md font-medium text-gray-600">Country</label>
                                        <p className="text-gray-900">{selectedReseller.country || 'N/A'}</p>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-md font-medium text-gray-600">Zip Code</label>
                                        <p className="text-gray-900">{selectedReseller.zip_code || 'N/A'}</p>
                                    </div>

                                </div>
                            </CardBody>
                        </Card>

                    </div>
                    <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto sm:justify-end">

                        <Button
                            color="danger"
                            variant="solid"
                            onClick={handleViewDialogClose}
                            className='min-w-[100px]'
                        >
                            Close
                        </Button>
                    </div>
                </ModalBody>
            </ModalContent>
        </Modal>
    );
};

export default ViewReseller;