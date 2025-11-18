"use client";

import {
    Dropdown,
    DropdownTrigger,
    DropdownMenu,
    DropdownItem,
    Button,
    DropdownSection,
} from "@heroui/react";
import {
    Download,
    FileText,
    FileCog,
    FileArchive,
    Box,
    Layers,
} from "lucide-react";
import { useState } from "react";
import { FaCube } from "react-icons/fa6";
import { useSelector } from "react-redux";
import DialogForm from "./DialogForm";
import UserNotFound from "./UserNotFound";

type FileLinks = {
    datasheetPdf?: string;
    drawingPdf?: string;
    dwg?: string;
    dxf?: string;
    step?: string;
    iges?: string;
    obj?: string;
    skp?: string;
    zipAll?: string;
};


export const DownloadMenu = ({ f }: { f: FileLinks }) => {


    const [openDialog, setOpenDialog] = useState(false);
    const handleDialogOpen = () => setOpenDialog(true);
    const handleDialogClose = () => setOpenDialog(false);

    const userData = useSelector((state: any) => state?.UserData);

    const isAuthenticated = userData && userData.id !== null && userData.id !== "" ? true : false;

    const handleDownload = (link: string) => {
        if (!isAuthenticated) {
            console.log("🚀 ~ handleDownload ~ (Not Authenticated:)", (!isAuthenticated))
            handleDialogOpen();
            return;
        }

        // Trigger download
        const a = document.createElement("a");
        a.href = link;
        a.download = link.split("/").pop() || "file";
        a.click();
    };



    const pdfItems = [
        f.datasheetPdf && { key: "datasheetPdf", label: "Datasheet (PDF)", icon: FileText, link: f.datasheetPdf },
        f.drawingPdf && { key: "drawingPdf", label: "Drawing (PDF)", icon: FileText, link: f.drawingPdf },
    ].filter(Boolean);

    const cadItems = [
        f.dwg && { key: "dwg", label: "AutoCAD (DWG)", icon: FileCog, link: f.dwg },
        f.dxf && { key: "dxf", label: "AutoCAD (DXF)", icon: FileCog, link: f.dxf },
        f.step && { key: "step", label: "3D CAD (STEP)", icon: FaCube, link: f.step },
        f.iges && { key: "iges", label: "3D CAD (IGES)", icon: FaCube, link: f.iges },
    ].filter(Boolean);

    const modelItems = [
        f.obj && { key: "obj", label: "3D Model (OBJ)", icon: Box, link: f.obj },
        f.skp && { key: "skp", label: "SketchUp (SKP)", icon: Layers, link: f.skp },
    ].filter(Boolean);

    const bundleItem = f.zipAll
        ? [
            {
                key: "zipAll",
                label: "Download All (ZIP)",
                icon: FileArchive,
                link: f.zipAll,
                bold: true,
            },
        ]
        : [];

    // Build DropdownSection array safely
    const sections: any = [
        pdfItems.length > 0 && (
            <DropdownSection key="pdf" title="PDF Documents">
                {pdfItems.map((item: any) => (
                    <DropdownItem
                        key={item.key}
                        startContent={<item.icon size={16} />}
                        onClick={(e) => handleDownload(item.link)}
                    >
                        {item.label}
                    </DropdownItem>
                ))}
            </DropdownSection>
        ),

        cadItems.length > 0 && (
            <DropdownSection key="cad" title="CAD Files">
                {cadItems.map((item: any) => (
                    <DropdownItem
                        key={item.key}
                        startContent={<item.icon size={16} />}
                        onClick={(e) => handleDownload(item.link)}
                    >
                        {item.label}
                    </DropdownItem>
                ))}
            </DropdownSection>
        ),

        modelItems.length > 0 && (
            <DropdownSection key="models" title="3D Models">
                {modelItems.map((item: any) => (
                    <DropdownItem
                        key={item.key}
                        startContent={<item.icon size={16} />}
                        onClick={(e) => handleDownload(item.link)}
                    >
                        {item.label}
                    </DropdownItem>
                ))}
            </DropdownSection>
        ),

        bundleItem.length > 0 && (
            <DropdownSection key="zip" title="All Files">
                {bundleItem.map((item: any) => (
                    <DropdownItem
                        key={item.key}
                        startContent={<item.icon size={16} />}
                        onClick={() => handleDownload(item.link)}
                    >
                        {item.label}
                    </DropdownItem>
                ))}
            </DropdownSection>
        ),
    ].filter(Boolean);

    return (
        <>
            <Dropdown>
                <DropdownTrigger>
                    <Button
                        variant="ghost"
                        className="rounded-full px-4 text-sm gap-2"
                        startContent={<Download size={16} />}
                    >
                        Download
                    </Button>
                </DropdownTrigger>

                <DropdownMenu aria-label="Download options" className="w-64">
                    {sections}
                </DropdownMenu>
            </Dropdown>

            <DialogForm
                size='2xl'
                openDialog={openDialog}
                handleDialogClose={handleDialogClose}
                bodyContent={<UserNotFound />}
            />
        </>
    );
};
