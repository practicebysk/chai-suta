import ProtectedRoute from "@/components/admin/ProtectedRoute";
import Sidebar from "@/components/admin/Sidebar";
import { ToastProvider } from "@/components/admin/Toast";

/** Layout for all authenticated admin pages: guard + sidebar + toast provider. */
export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoute>
      <ToastProvider>
        <div className="flex min-h-screen flex-col bg-cream lg:flex-row">
          <Sidebar />
          <div className="flex-1">
            <div className="mx-auto max-w-5xl px-4 py-8 sm:px-8">{children}</div>
          </div>
        </div>
      </ToastProvider>
    </ProtectedRoute>
  );
}
