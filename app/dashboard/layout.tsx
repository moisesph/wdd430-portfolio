import { auth } from "@/auth";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";

export default async function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <section className="container mx-auto px-4 py-8">
      <h1 className="mb-6 text-3xl font-bold">Project Dashboard</h1>
      {children}
    </section>
  );
}