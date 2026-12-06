"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { LogOutIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { authClient } from "@/lib/auth-client"

export function AccountSignOutButton() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  async function handleSignOut() {
    if (loading) return
    setLoading(true)
    try {
      await authClient.signOut()
      router.replace("/")
      router.refresh()
    } catch {
      setLoading(false)
    }
  }

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={handleSignOut}
      disabled={loading}
      className="text-muted-foreground hover:text-destructive"
    >
      <LogOutIcon className="mr-2 h-4 w-4" />
      {loading ? "Keluar..." : "Keluar dari Akun"}
    </Button>
  )
}
