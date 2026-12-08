"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logoutAction } from "@/app/admin/login/actions";

export function AdminToolbar() {
  const pathname = usePathname();
  if (pathname === "/admin/login") return null;

  return (
    <div className="fixed inset-x-0 top-20 z-40 border-b border-violet-300/10 bg-[#17131f]/95 backdrop-blur-xl">
      <div className="shell flex min-h-14 items-center justify-between gap-4 text-sm">
        <Link className="font-semibold text-violet-200 hover:text-white" href="/admin">Enquiry administration</Link>
        <form action={logoutAction}><button className="text-violet-100/55 hover:text-white" type="submit">Sign out</button></form>
      </div>
    </div>
  );
}
