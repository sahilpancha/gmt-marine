"use client";

import RouteAware from "@/components/RouteAware";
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
                <Next13ProgressBar height="5px" color="#DE4538" options={{ showSpinner: false }} showOnShallow />
                {children}
                {/* <RouteAware hideOn={['reseller', 'admin', 'agent', 'after-signup', 'became-a-partner']}>
                    <WhatsAppButton />
                </RouteAware> */}
            </HeroUIProvider>
        </Provider>
    );
}
