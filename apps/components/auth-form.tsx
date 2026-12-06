"use client"

import { FormEvent, useState } from "react"
import { useRouter } from "next/navigation"
import {
  AlertCircleIcon,
  EyeIcon,
  EyeOffIcon,
  Loader2Icon,
  LockIcon,
  MailIcon,
  UserIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { authClient } from "@/lib/auth-client"

export type AuthMode = "login" | "signup"
export type PendingAction = "credentials" | "google" | null

const POST_AUTH_PATH = "/"

export interface AuthInputValidation {
  isValid: boolean
  errorMessage: string | null
}

export function validateAuthInput({
  mode,
  email,
  password,
  name,
}: {
  mode: AuthMode
  email: string
  password: string
  name?: string
}): AuthInputValidation {
  const trimmedEmail = email.trim()
  const trimmedName = (name ?? "").trim()

  if (!trimmedEmail) {
    return {
      isValid: false,
      errorMessage: "Masukkan alamat email Anda.",
    }
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    return {
      isValid: false,
      errorMessage: "Format alamat email tidak valid.",
    }
  }

  if (password.length < 8) {
    return {
      isValid: false,
      errorMessage: "Kata sandi harus terdiri dari minimal 8 karakter.",
    }
  }

  if (mode === "signup" && trimmedName.length < 2) {
    return {
      isValid: false,
      errorMessage: "Masukkan nama lengkap Anda (minimal 2 karakter).",
    }
  }

  return {
    isValid: true,
    errorMessage: null,
  }
}

export function getAuthErrorMessage(
  type: "google" | "credentials" | "general",
  mode: AuthMode
): string {
  if (type === "google") {
    return "Sambungan autentikasi Google tidak dapat dimulai. Silakan coba kembali."
  }
  if (type === "credentials") {
    return mode === "signup"
      ? "Pendaftaran akun tidak dapat diselesaikan. Silakan periksa kembali rincian data Anda."
      : "Email atau kata sandi tidak cocok. Silakan periksa kembali dan coba lagi."
  }
  return "Layanan autentikasi sedang tidak tersedia. Silakan coba beberapa saat lagi."
}

function GoogleIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true" {...props}>
      <path
        fill="#EA4335"
        d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.7c4.3-4 6.9-9.9 6.9-17.1z"
      />
      <path
        fill="#FBBC05"
        d="M10.5 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.2.8-4.7l-7.9-6.1C.9 16.4 0 20.1 0 24s.9 7.6 2.6 10.8l7.9-6.1z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.7c-2.1 1.4-4.8 2.3-8.5 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"
      />
    </svg>
  )
}

export function AuthForm({
  credentialsEnabled,
  googleEnabled,
  mode,
  variant = "default",
}: {
  credentialsEnabled: boolean
  googleEnabled: boolean
  mode: AuthMode
  variant?: "default" | "sheet"
}) {
  const router = useRouter()
  const [pendingAction, setPendingAction] = useState<PendingAction>(null)
  const [error, setError] = useState<string | null>(null)
  const [showPassword, setShowPassword] = useState(false)
  const isPending = pendingAction !== null

  async function handleGoogle() {
    if (isPending) return

    setPendingAction("google")
    setError(null)

    try {
      const result = await authClient.signIn.social({
        provider: "google",
        callbackURL: POST_AUTH_PATH,
      })

      if (result.error) {
        setError(getAuthErrorMessage("google", mode))
        setPendingAction(null)
      }
    } catch {
      setError(getAuthErrorMessage("google", mode))
      setPendingAction(null)
    }
  }

  async function handleCredentials(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!credentialsEnabled || isPending) return

    const form = new FormData(event.currentTarget)
    const email = String(form.get("email") ?? "").trim()
    const password = String(form.get("password") ?? "")
    const name = String(form.get("name") ?? "").trim()

    const validation = validateAuthInput({
      mode,
      email,
      password,
      name,
    })

    if (!validation.isValid) {
      setError(validation.errorMessage)
      return
    }

    setPendingAction("credentials")
    setError(null)

    try {
      const result =
        mode === "signup"
          ? await authClient.signUp.email({
              name,
              email,
              password,
              callbackURL: POST_AUTH_PATH,
            })
          : await authClient.signIn.email({
              email,
              password,
              callbackURL: POST_AUTH_PATH,
            })

      if (result.error) {
        setError(getAuthErrorMessage("credentials", mode))
        setPendingAction(null)
        return
      }

      router.replace(POST_AUTH_PATH)
      router.refresh()
    } catch {
      setError(getAuthErrorMessage("general", mode))
      setPendingAction(null)
    }
  }

  // Tampilan Varian Sheet (sesuai visual mockup Redesain Login Yura Sera)
  if (variant === "sheet") {
    return (
      <div className="flex flex-col gap-5">
        {credentialsEnabled ? (
          <form className="flex flex-col gap-5" onSubmit={handleCredentials}>
            {mode === "signup" ? (
              <div className="flex flex-col gap-2">
                <Label
                  htmlFor="name"
                  className="text-sm font-bold text-[#1B2A21]"
                >
                  Nama Lengkap
                </Label>
                <Input
                  autoComplete="name"
                  className="h-[52px] rounded-[14px] border-[1.5px] border-[#7D8E83] bg-white px-4 text-base text-[#1B2A21] focus-visible:border-[#17603B] focus-visible:ring-1 focus-visible:ring-[#17603B]"
                  disabled={isPending}
                  id="name"
                  minLength={2}
                  name="name"
                  placeholder="Nama lengkap Anda"
                  required
                />
              </div>
            ) : null}

            <div className="flex flex-col gap-2">
              <Label
                htmlFor="email"
                className="text-sm font-bold text-[#1B2A21]"
              >
                Email
              </Label>
              <Input
                autoComplete="email"
                className="h-[52px] rounded-[14px] border-[1.5px] border-[#7D8E83] bg-white px-4 text-base text-[#1B2A21] placeholder:text-neutral-400 focus-visible:border-[#17603B] focus-visible:ring-1 focus-visible:ring-[#17603B]"
                disabled={isPending}
                id="email"
                name="email"
                placeholder="nama@email.com"
                required
                type="email"
              />
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <Label
                  htmlFor="password"
                  className="text-sm font-bold text-[#1B2A21]"
                >
                  Kata sandi
                </Label>
              </div>
              <div className="relative">
                <Input
                  autoComplete={
                    mode === "signup" ? "new-password" : "current-password"
                  }
                  className="h-[52px] w-full rounded-[14px] border-[1.5px] border-[#7D8E83] bg-white pr-14 pl-4 text-base text-[#1B2A21] placeholder:text-neutral-400 focus-visible:border-[#17603B] focus-visible:ring-1 focus-visible:ring-[#17603B]"
                  disabled={isPending}
                  id="password"
                  minLength={8}
                  name="password"
                  placeholder="Kata sandi Anda"
                  required
                  type={showPassword ? "text" : "password"}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute top-0 right-0 flex size-[52px] cursor-pointer items-center justify-center border-0 bg-transparent text-[#4A5A50] transition-colors hover:text-[#1B2A21] focus:outline-hidden"
                  aria-label={
                    showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"
                  }
                >
                  {showPassword ? (
                    <EyeOffIcon className="size-[22px]" />
                  ) : (
                    <EyeIcon className="size-[22px]" />
                  )}
                </button>
              </div>
            </div>

            <Button
              className="h-[54px] w-full cursor-pointer rounded-[14px] border-0 bg-[#17603B] text-base font-bold text-white transition-colors hover:bg-[#124b2e] disabled:opacity-70"
              disabled={isPending}
              type="submit"
            >
              {pendingAction === "credentials" ? (
                <span className="inline-flex items-center gap-2">
                  <Loader2Icon className="size-5 animate-spin" />
                  {mode === "signup" ? "Mendaftarkan…" : "Memproses…"}
                </span>
              ) : mode === "signup" ? (
                "Daftar Akun"
              ) : (
                "Masuk"
              )}
            </Button>
          </form>
        ) : null}

        {googleEnabled && credentialsEnabled ? (
          <div className="flex items-center gap-3.5 text-sm font-semibold text-[#4A5A50]">
            <div className="h-px flex-1 bg-[#D5DDD7]" />
            atau
            <div className="h-px flex-1 bg-[#D5DDD7]" />
          </div>
        ) : null}

        {googleEnabled ? (
          <Button
            className="flex h-[52px] w-full cursor-pointer items-center justify-center gap-3 rounded-[14px] border-[1.5px] border-[#B8C4BB] bg-white text-base font-semibold text-[#1B2A21] shadow-none transition-colors hover:bg-neutral-50 disabled:opacity-70"
            disabled={isPending}
            onClick={handleGoogle}
            type="button"
            variant="outline"
          >
            {pendingAction === "google" ? (
              <>
                <Loader2Icon className="size-5 animate-spin text-[#17603B]" />
                <span>Menghubungkan ke Google…</span>
              </>
            ) : (
              <>
                <GoogleIcon className="size-5" />
                <span>Masuk dengan Google</span>
              </>
            )}
          </Button>
        ) : null}

        {error ? (
          <div
            aria-live="polite"
            className="flex items-start gap-2.5 rounded-[14px] border border-red-200 bg-red-50 p-3.5 text-xs text-red-700"
            role="alert"
          >
            <AlertCircleIcon className="mt-0.5 size-4 shrink-0" />
            <span className="leading-relaxed">{error}</span>
          </div>
        ) : null}
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {googleEnabled ? (
        <Button
          className="relative flex w-full items-center justify-center gap-2.5 rounded-xl border-border/80 bg-background py-5 text-sm font-semibold text-foreground shadow-2xs hover:bg-muted/50 cursor-pointer"
          disabled={isPending}
          onClick={handleGoogle}
          type="button"
          variant="outline"
        >
          {pendingAction === "google" ? (
            <>
              <Loader2Icon className="size-4 animate-spin text-emerald-700" />
              <span>Menghubungkan ke Google…</span>
            </>
          ) : (
            <>
              <GoogleIcon className="size-4.5" />
              <span>Lanjutkan dengan Google</span>
            </>
          )}
        </Button>
      ) : null}

      {credentialsEnabled ? (
        <>
          {googleEnabled ? (
            <div className="flex items-center gap-3 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
              <span className="h-px flex-1 bg-border/60" />
              atau gunakan email
              <span className="h-px flex-1 bg-border/60" />
            </div>
          ) : null}

          <form className="space-y-3.5" onSubmit={handleCredentials}>
            {mode === "signup" ? (
              <div className="space-y-1.5">
                <Label htmlFor="name" className="text-xs font-semibold text-foreground">
                  Nama Lengkap
                </Label>
                <div className="relative">
                  <UserIcon className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    autoComplete="name"
                    className="rounded-xl pl-9 text-sm"
                    disabled={isPending}
                    id="name"
                    minLength={2}
                    name="name"
                    placeholder="Contoh: Budi Santoso"
                    required
                  />
                </div>
              </div>
            ) : null}

            <div className="space-y-1.5">
              <Label htmlFor="email" className="text-xs font-semibold text-foreground">
                Email
              </Label>
              <div className="relative">
                <MailIcon className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  autoComplete="email"
                  className="rounded-xl pl-9 text-sm"
                  disabled={isPending}
                  id="email"
                  name="email"
                  placeholder="nama@email.com"
                  required
                  type="email"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="password" className="text-xs font-semibold text-foreground">
                Kata Sandi
              </Label>
              <div className="relative">
                <LockIcon className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  autoComplete={
                    mode === "signup" ? "new-password" : "current-password"
                  }
                  className="rounded-xl pl-9 pr-10 text-sm"
                  disabled={isPending}
                  id="password"
                  minLength={8}
                  name="password"
                  placeholder="Minimal 8 karakter"
                  required
                  type={showPassword ? "text" : "password"}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 p-1 text-muted-foreground transition-colors hover:text-foreground focus:outline-hidden cursor-pointer"
                  aria-label={showPassword ? "Sembunyikan kata sandi" : "Lihat kata sandi"}
                >
                  {showPassword ? (
                    <EyeOffIcon className="size-4" />
                  ) : (
                    <EyeIcon className="size-4" />
                  )}
                </button>
              </div>
            </div>

            <Button
              className="w-full rounded-xl bg-emerald-700 py-5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-emerald-800 disabled:opacity-70 cursor-pointer"
              disabled={isPending}
              type="submit"
            >
              {pendingAction === "credentials" ? (
                <span className="inline-flex items-center gap-2">
                  <Loader2Icon className="size-4 animate-spin" />
                  {mode === "signup" ? "Mendaftarkan akun…" : "Memproses masuk…"}
                </span>
              ) : mode === "signup" ? (
                "Daftar Akun Baru"
              ) : (
                "Masuk dengan Email"
              )}
            </Button>
          </form>
        </>
      ) : null}

      {error ? (
        <div
          aria-live="polite"
          className="flex items-start gap-2.5 rounded-xl border border-destructive/20 bg-destructive/10 p-3 text-xs text-destructive"
          role="alert"
        >
          <AlertCircleIcon className="mt-0.5 size-4 shrink-0" />
          <span className="leading-relaxed">{error}</span>
        </div>
      ) : null}
    </div>
  )
}
