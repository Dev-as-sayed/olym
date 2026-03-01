import { ReactNode } from "react";
import { getAuthSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import AdminSidebar from "@/components/navbar/AdminSidebar";
import AdminTopbar from "@/components/navbar/AdminTopbar";

export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await getAuthSession();

  console.log(session);

  if (!session?.user || session?.user?.role !== "ADMIN") {
    redirect("/login");
  }
  if (!session) {
    redirect("/login");
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <AdminSidebar />

      <div className="flex flex-col flex-1">
        <AdminTopbar />
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}
