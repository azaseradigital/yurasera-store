import { redirect } from "next/navigation"
import type { ReactNode } from "react"

import { isAuthenticated, fetchAuthQuery } from "@/lib/auth-server"
import { api } from "@/convex/_generated/api"
import { AdminHeader } from "@/components/admin-header"

export default async function AdminLayout({
  children,
}: {
  children: ReactNode
}) {
  const authenticated = await isAuthenticated()

  if (!authenticated) {
    redirect("/login")
  }

  // Verifikasi apakah pengguna memiliki peran admin
  try {
    const currentUser = await fetchAuthQuery(api.auth.public.queries.getCurrentUser)
    if (!currentUser || currentUser.role !== "admin") {
      redirect("/account?error=unauthorized_admin")
    }
  } catch {
    redirect("/account?error=unauthorized_admin")
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <AdminHeader />
      <div className="flex-1 w-full">{children}</div>
    </div>
  )
}
