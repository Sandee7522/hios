"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import { useState } from "react";
import SmoothScrollProvider from "@/components/common/SmoothScrollProvider";

export default function Providers({ children }) {
    const [queryClient] = useState(() => new QueryClient());

    return (
        <QueryClientProvider client={queryClient}>
            <SmoothScrollProvider>
                {children}
            </SmoothScrollProvider>
            <Toaster position="top-right" reverseOrder={false} />
        </QueryClientProvider>
    );
}
