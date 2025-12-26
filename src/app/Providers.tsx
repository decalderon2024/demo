import { ThemeProvider } from "@/components/theme /theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

const queryClient = new QueryClient();

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <ReactQueryDevtools />
      <ThemeProvider defaultTheme="light" storageKey="vite-ui-theme">
        <Toaster richColors closeButton expand position="top-center" />
        {children}
      </ThemeProvider>
    </QueryClientProvider>
  );
}
