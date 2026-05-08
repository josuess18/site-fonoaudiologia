import { redirect } from "next/navigation";
import { Sidebar } from "@/components/admin/sidebar";
import { getSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getSession();
  if (!user) {
    redirect("/admin/login");
  }

  return (
    <div className="flex min-h-screen bg-muted/30">
      <Sidebar userName={user.name} />
      <div className="flex-1 overflow-x-hidden">
        <div className="p-6 md:p-10">{children}</div>
      </div>
    </div>
  );
}
