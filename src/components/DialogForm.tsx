import { Modal, ModalContent, ModalHeader } from "@heroui/react";

interface IDialogFormProps {
    title?: string;
    size?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "5xl" | "full";
    openDialog?: boolean;
    handleDialogClose?: () => void;
    bodyContent?: React.ReactNode;
    className?: string;
}

const DialogForm: React.FC<IDialogFormProps> = ({
    title,
    size,
    openDialog,
    handleDialogClose,
    bodyContent,
    className
}) => {
    return (
        <Modal
            className={className}
            backdrop="blur"
            size={size} 
            placement="center"
            isOpen={openDialog}
            onClose={handleDialogClose}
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
            <ModalContent className="max-h-[90vh]">
                {title && (<ModalHeader className="flex flex-col gap-1">{title}</ModalHeader>)}
                {bodyContent}
            </ModalContent>
        </Modal>
    )
}

export default DialogForm
