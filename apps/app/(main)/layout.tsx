import type { ReactNode } from "react"

import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { isAuthenticated } from "@/lib/auth-server"

export default async function MainLayout({
  children,
}: {
  children: ReactNode
}) {
  const authenticated = await isAuthenticated()

  return (
    <div className="flex min-h-svh flex-col bg-background">
      <SiteHeader authenticated={authenticated} />
      <div className="flex flex-1 flex-col">
        <div className="@container/main flex flex-1 flex-col gap-2">
          {children}
        </div>
      </div>
      <SiteFooter />
    </div>
  )
}
