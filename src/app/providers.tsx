"use client";

import WhatsAppButton from "@/components/WhatsAppButton";
import store from "@/store/store";
import { HeroUIProvider } from "@heroui/react";
import { useRouter } from "next/navigation";
import Next13ProgressBar from "next13-progressbar";
import { Toaster } from "react-hot-toast";
import { Provider } from "react-redux";

export function Providers({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    return (
        <Provider store={store}>
            <Toaster position="bottom-right" />
            <HeroUIProvider navigate={router.push}>
                <Next13ProgressBar height="5px" color="#8DC84B" options={{ showSpinner: false }} showOnShallow />
                {children}
                <WhatsAppButton />
            </HeroUIProvider>
        </Provider>
    );
}
