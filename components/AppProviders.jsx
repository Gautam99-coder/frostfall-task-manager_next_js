 "use client";

import { ToastProvider } from "@/components/Toaster";

export default function AppProviders({ children }) {
  return <ToastProvider>{children}</ToastProvider>;
}
