"use client"

import { FormEvent, useState } from "react"
import { useRouter } from "next/navigation"
import { useMutation } from "convex/react"
import {
  AlertCircleIcon,
  ExternalLinkIcon,
  Loader2Icon,
  MessageCircleIcon,
  PencilIcon,
  PlusIcon,
} from "lucide-react"
import { toast } from "sonner"

import { api } from "@/convex/_generated/api"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  formatPhoneForWhatsAppLink,
  formatPhoneNumberForDisplay,
  isValidIndonesianPhoneNumber,
} from "@/lib/phone-helpers"

export function AccountWhatsappSection({
  initialWhatsapp,
}: {
  initialWhatsapp: string | null
}) {
  const router = useRouter()
  const updateWhatsapp = useMutation(api.auth.public.mutations.updateCurrentUserWhatsapp)

  const [isOpen, setIsOpen] = useState(false)
  const [phoneNumber, setPhoneNumber] = useState(initialWhatsapp ?? "")
  const [isPending, setIsPending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  function handleOpen() {
    setPhoneNumber(initialWhatsapp ?? "")
    setError(null)
    setIsOpen(true)
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmed = phoneNumber.trim()

    if (!isValidIndonesianPhoneNumber(trimmed)) {
      setError(
        "Nomor WhatsApp tidak valid. Pastikan nomor diawali 08 atau 628 dengan panjang 10-15 digit angka."
      )
      return
    }

    setIsPending(true)
    setError(null)

    try {
      await updateWhatsapp({ nomorWhatsapp: trimmed })
      toast.success("Nomor WhatsApp berhasil disimpan!")
      setIsOpen(false)
      router.refresh()
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : "Gagal menyimpan nomor WhatsApp. Silakan coba kembali."
      setError(message)
    } finally {
      setIsPending(false)
    }
  }

  const hasWhatsapp = Boolean(initialWhatsapp && initialWhatsapp.trim())
  const waChatLink = hasWhatsapp
    ? `https://wa.me/${formatPhoneForWhatsAppLink(initialWhatsapp!)}`
    : null

  return (
    <>
      <div className="flex flex-col gap-3 rounded-xl border bg-muted/30 p-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400">
            <MessageCircleIcon className="size-4.5" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-muted-foreground">Nomor WhatsApp</p>
            {hasWhatsapp ? (
              <p className="text-xs sm:text-sm font-semibold text-foreground truncate">
                {formatPhoneNumberForDisplay(initialWhatsapp!)}
              </p>
            ) : (
              <p className="text-xs sm:text-sm italic text-muted-foreground">
                Belum ditambahkan
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
          {hasWhatsapp && waChatLink ? (
            <a
              className="inline-flex h-8 items-center gap-1 rounded-lg border border-border/80 bg-background px-2.5 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
              href={waChatLink}
              rel="noopener noreferrer"
              target="_blank"
              title="Tes hubungi via WhatsApp"
            >
              <ExternalLinkIcon className="size-3.5" />
              <span className="hidden sm:inline">Tes Chat</span>
            </a>
          ) : null}

          <Button
            className="h-8 gap-1.5 px-3 text-xs font-medium cursor-pointer"
            onClick={handleOpen}
            size="sm"
            variant={hasWhatsapp ? "outline" : "default"}
          >
            {hasWhatsapp ? (
              <>
                <PencilIcon className="size-3.5" />
                Ubah
              </>
            ) : (
              <>
                <PlusIcon className="size-3.5" />
                Tambah Nomor
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Modal Dialog Form Tambah / Ubah WhatsApp */}
      <Dialog onOpenChange={setIsOpen} open={isOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-base font-bold text-foreground sm:text-lg">
              {hasWhatsapp ? "Ubah Nomor WhatsApp" : "Tambah Nomor WhatsApp"}
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground leading-relaxed">
              Nomor WhatsApp digunakan untuk memudahkan koordinasi pengiriman pesanan buah segar dan verifikasi akun Anda di Toko Yura Sera.
            </DialogDescription>
          </DialogHeader>

          <form className="space-y-4 py-2" onSubmit={handleSubmit}>
            <div className="space-y-1.5">
              <Label htmlFor="whatsapp" className="text-xs font-semibold text-foreground">
                Nomor WhatsApp Aktif
              </Label>
              <div className="relative">
                <MessageCircleIcon className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  autoComplete="tel"
                  className="rounded-xl pl-9 text-sm"
                  disabled={isPending}
                  id="whatsapp"
                  name="whatsapp"
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="Contoh: 081234567890"
                  required
                  type="tel"
                  value={phoneNumber}
                />
              </div>
              <p className="text-[11px] text-muted-foreground">
                Format nomor Indonesia (diawali 08 atau 628, 10–15 digit angka).
              </p>
            </div>

            {error ? (
              <div
                aria-live="polite"
                className="flex items-start gap-2.5 rounded-xl border border-destructive/20 bg-destructive/10 p-3 text-xs text-destructive"
                role="alert"
              >
                <AlertCircleIcon className="mt-0.5 size-4 shrink-0" />
                <span>{error}</span>
              </div>
            ) : null}

            <DialogFooter className="gap-2 sm:gap-0 pt-2">
              <Button
                disabled={isPending}
                onClick={() => setIsOpen(false)}
                type="button"
                variant="outline"
              >
                Batal
              </Button>
              <Button
                className="bg-emerald-700 hover:bg-emerald-800 text-white cursor-pointer"
                disabled={isPending}
                type="submit"
              >
                {isPending ? (
                  <span className="inline-flex items-center gap-1.5">
                    <Loader2Icon className="size-3.5 animate-spin" />
                    Menyimpan…
                  </span>
                ) : (
                  "Simpan Nomor"
                )}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  )
}
