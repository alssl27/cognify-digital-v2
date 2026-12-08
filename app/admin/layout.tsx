import type { Metadata } from "next";
import { AdminToolbar } from "@/components/admin/admin-toolbar";

export const metadata: Metadata = {
  robots: { index: false, follow: false, nocache: true },
};

export default function AdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div>
      <AdminToolbar />
      {children}
    </div>
  );
}
