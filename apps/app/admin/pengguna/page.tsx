"use client"

import { useMemo, useState } from "react"
import { useMutation, useQuery } from "convex/react"
import {
  CrownIcon,
  InfoIcon,
  SearchIcon,
  ShieldCheckIcon,
  ShieldMinusIcon,
  ShieldPlusIcon,
  UsersIcon,
} from "lucide-react"

import { api } from "@/convex/_generated/api"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Skeleton } from "@/components/ui/skeleton"

type AdminRole = "owner" | "admin" | "customer"

interface AdminDirectoryEntry {
  userId: string
  name: string
  email: string
  image: string | null
  createdAt: number | null
  role: AdminRole
  isSelf: boolean
  addedAt: number | null
  addedBy: string | null
}

interface PendingAction {
  type: "grant" | "revoke"
  email: string
  name: string
}

interface Feedback {
  tone: "success" | "error"
  message: string
}

const getInitials = (name: string): string => {
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("")
  return initials || "?"
}

const formatJoinedDate = (value: number | null): string => {
  if (!value) return "Belum pernah masuk"
  return `Terdaftar ${new Intl.DateTimeFormat("id-ID", { dateStyle: "medium" }).format(new Date(value))}`
}

function RoleBadge({ role }: { role: AdminRole }) {
  if (role === "owner") {
    return (
      <Badge className="gap-1 border-emerald-300 bg-emerald-100 text-[11px] text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
        <CrownIcon className="size-3" />
        Pemilik
      </Badge>
    )
  }

  if (role === "admin") {
    return (
      <Badge
        variant="outline"
        className="gap-1 border-emerald-300 text-[11px] text-emerald-700 dark:text-emerald-300"
      >
        <ShieldCheckIcon className="size-3" />
        Admin
      </Badge>
    )
  }

  return (
    <Badge variant="outline" className="text-[11px] text-muted-foreground">
      Pelanggan
    </Badge>
  )
}

export default function AdminPenggunaPage() {
  const directory = useQuery(api.auth.public.queries.getAdminDirectory, {})
  const grantAdminAccess = useMutation(api.auth.public.mutations.grantAdminAccess)
  const revokeAdminAccess = useMutation(api.auth.public.mutations.revokeAdminAccess)

  const [search, setSearch] = useState("")
  const [pendingAction, setPendingAction] = useState<PendingAction | null>(null)
  const [dialogError, setDialogError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [feedback, setFeedback] = useState<Feedback | null>(null)

  const users = useMemo<AdminDirectoryEntry[]>(
    () => (directory ?? []) as AdminDirectoryEntry[],
    [directory],
  )

  const filteredUsers = useMemo(() => {
    const query = search.trim().toLowerCase()
    if (!query) return users
    return users.filter(
      (user) =>
        user.name.toLowerCase().includes(query) || user.email.includes(query),
    )
  }, [users, search])

  const openDialog = (action: PendingAction) => {
    setDialogError(null)
    setPendingAction(action)
  }

  const closeDialog = () => {
    if (isSubmitting) return
    setPendingAction(null)
    setDialogError(null)
  }

  const handleConfirm = async () => {
    if (!pendingAction) return

    setIsSubmitting(true)
    setDialogError(null)

    try {
      if (pendingAction.type === "grant") {
        await grantAdminAccess({ email: pendingAction.email })
        setFeedback({
          tone: "success",
          message: `${pendingAction.email} sekarang dapat membuka panel pengelola.`,
        })
      } else {
        await revokeAdminAccess({ email: pendingAction.email })
        setFeedback({
          tone: "success",
          message: `Akses admin ${pendingAction.email} telah dicabut.`,
        })
      }
      setPendingAction(null)
    } catch (error) {
      setDialogError(
        error instanceof Error
          ? error.message
          : "Terjadi kesalahan saat menyimpan perubahan",
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  const renderAction = (user: AdminDirectoryEntry) => {
    if (user.role === "owner") {
      return (
        <span className="inline-flex items-center gap-1.5 text-[11px] text-muted-foreground">
          <CrownIcon className="size-3.5 text-emerald-600" />
          Pemilik toko
        </span>
      )
    }

    if (user.isSelf) {
      return (
        <span className="inline-flex items-center gap-1.5 text-[11px] text-muted-foreground">
          <ShieldCheckIcon className="size-3.5 text-emerald-600" />
          Akun Anda
        </span>
      )
    }

    if (user.role === "admin") {
      return (
        <Button
          variant="outline"
          size="sm"
          className="gap-1.5 rounded-xl text-destructive hover:border-destructive/30 hover:text-destructive"
          onClick={() =>
            openDialog({ type: "revoke", email: user.email, name: user.name })
          }
        >
          <ShieldMinusIcon className="size-3.5" />
          Cabut akses
        </Button>
      )
    }

    return (
      <Button
        size="sm"
        className="gap-1.5 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700"
        onClick={() =>
          openDialog({ type: "grant", email: user.email, name: user.name })
        }
      >
        <ShieldPlusIcon className="size-3.5" />
        Jadikan admin
      </Button>
    )
  }

  const isGrant = pendingAction?.type === "grant"

  return (
    <main className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            Kelola Akses Admin
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Berikan atau cabut akses panel pengelola untuk pengguna yang sudah
            masuk dengan akun Google-nya.
          </p>
        </div>
        <Badge
          variant="outline"
          className="inline-flex w-fit items-center gap-1.5 rounded-xl px-3 py-1 text-xs text-muted-foreground"
        >
          <UsersIcon className="size-3.5" />
          {users.length} pengguna terdaftar
        </Badge>
      </div>

      <Alert className="border-emerald-200 bg-emerald-50/70 text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-200">
        <CrownIcon className="size-4" />
        <AlertTitle>Pemilik toko</AlertTitle>
        <AlertDescription className="text-emerald-800/90 dark:text-emerald-300/90">
          Email pemilik ditetapkan pada pengaturan server. Akun tersebut selalu
          memiliki akses penuh dan tidak dapat dicabut dari panel ini.
        </AlertDescription>
      </Alert>

      {feedback && (
        <Alert
          className={
            feedback.tone === "success"
              ? "border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-200"
              : "border-destructive/40 bg-destructive/5 text-destructive"
          }
        >
          <InfoIcon className="size-4" />
          <AlertDescription className="flex items-center justify-between gap-3 text-current">
            <span>{feedback.message}</span>
            <button
              type="button"
              onClick={() => setFeedback(null)}
              className="shrink-0 text-xs font-medium underline underline-offset-2"
            >
              Tutup
            </button>
          </AlertDescription>
        </Alert>
      )}

      <Card className="overflow-hidden">
        <div className="border-b p-4">
          <div className="relative">
            <SearchIcon className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Cari nama atau email pengguna..."
              aria-label="Cari pengguna terdaftar"
              className="pl-9"
            />
          </div>
        </div>

        {directory === undefined ? (
          <div className="divide-y">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="flex items-center gap-3 px-4 py-4"
              >
                <Skeleton className="size-10 rounded-full" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-3 w-40" />
                  <Skeleton className="h-3 w-56" />
                </div>
                <Skeleton className="h-7 w-24 rounded-xl" />
              </div>
            ))}
          </div>
        ) : filteredUsers.length === 0 ? (
          <p className="px-4 py-12 text-center text-sm text-muted-foreground">
            {users.length === 0
              ? "Belum ada pengguna terdaftar."
              : "Tidak ada pengguna yang cocok dengan pencarian."}
          </p>
        ) : (
          <ul className="divide-y">
            {filteredUsers.map((user) => (
              <li
                key={user.userId}
                className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <Avatar className="size-10">
                    {user.image ? (
                      <AvatarImage src={user.image} alt="" />
                    ) : null}
                    <AvatarFallback className="bg-emerald-100 text-sm font-semibold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                      {getInitials(user.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="truncate text-sm font-semibold text-foreground">
                        {user.name}
                      </p>
                      <RoleBadge role={user.role} />
                    </div>
                    <p className="truncate text-xs text-muted-foreground">
                      {user.email}
                    </p>
                    <p className="mt-0.5 text-[11px] text-muted-foreground">
                      {formatJoinedDate(user.createdAt)}
                    </p>
                  </div>
                </div>
                <div className="shrink-0 sm:pl-4">{renderAction(user)}</div>
              </li>
            ))}
          </ul>
        )}
      </Card>

      <Dialog
        open={pendingAction !== null}
        onOpenChange={(open) => {
          if (!open) closeDialog()
        }}
      >
        <DialogContent className="max-w-md rounded-3xl p-6">
          <DialogHeader>
            <DialogTitle>
              {isGrant ? "Jadikan admin?" : "Cabut akses admin?"}
            </DialogTitle>
            <DialogDescription>
              {isGrant
                ? `${pendingAction?.name || pendingAction?.email} akan mendapatkan akses penuh ke panel pengelola, termasuk produk, pesanan, dan laporan penjualan.`
                : `${pendingAction?.name || pendingAction?.email} tidak lagi dapat membuka panel pengelola.`}
            </DialogDescription>
          </DialogHeader>

          {dialogError && (
            <p className="text-xs text-destructive">{dialogError}</p>
          )}

          <DialogFooter>
            <Button
              variant="outline"
              className="rounded-xl"
              onClick={closeDialog}
              disabled={isSubmitting}
            >
              Batal
            </Button>
            <Button
              variant={isGrant ? "default" : "destructive"}
              className={
                isGrant
                  ? "rounded-xl bg-emerald-600 text-white hover:bg-emerald-700"
                  : "rounded-xl"
              }
              onClick={handleConfirm}
              disabled={isSubmitting}
            >
              {isSubmitting
                ? "Memproses..."
                : isGrant
                  ? "Ya, jadikan admin"
                  : "Ya, cabut akses"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </main>
  )
}
