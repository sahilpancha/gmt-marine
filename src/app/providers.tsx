"use client";

import { HeroUIProvider } from "@heroui/react";
import { useRouter } from "next/navigation";
import Next13ProgressBar from "next13-progressbar";

export function Providers({ children }: { children: React.ReactNode }) {
  const router = useRouter();
    return (
        <HeroUIProvider navigate={router.push}>
            <Next13ProgressBar height="5px" color="#8DC84B" options={{ showSpinner: true }} showOnShallow />
            {children}
        </HeroUIProvider>
    );
}
