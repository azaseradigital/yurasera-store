"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  AppleIcon,
  LayoutDashboardIcon,
  PackageIcon,
  ShoppingBagIcon,
  BarChart3Icon,
  ImageIcon,
  LogOutIcon,
  StoreIcon,
  ShieldCheckIcon,
  UsersIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ThemeToggle } from "@/components/theme-toggle"
import { authClient } from "@/lib/auth-client"
import { siteConfig } from "@/lib/site-config"

const NAV_ITEMS = [
  {
    label: "Ringkasan",
    href: "/admin",
    icon: LayoutDashboardIcon,
  },
  {
    label: "Kelola Produk",
    href: "/admin/produk",
    icon: PackageIcon,
  },
  {
    label: "Pesanan Masuk",
    href: "/admin/pesanan",
    icon: ShoppingBagIcon,
  },
  {
    label: "Laporan Penjualan",
    href: "/admin/laporan",
    icon: BarChart3Icon,
  },
  {
    label: "Banner Beranda",
    href: "/admin/banner",
    icon: ImageIcon,
  },
  {
    label: "Kelola Admin",
    href: "/admin/pengguna",
    icon: UsersIcon,
  },
]

export function AdminHeader() {
  const pathname = usePathname()
  const router = useRouter()
  const { data: session } = authClient.useSession()

  const handleSignOut = async () => {
    try {
      await authClient.signOut()
      router.push("/")
      router.refresh()
    } catch {
      router.push("/")
    }
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Identitas Admin Toko */}
        <div className="flex items-center gap-3">
          <Link href="/admin" className="flex items-center gap-2.5 transition-opacity hover:opacity-90">
            <div className="flex size-9 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-xs">
              <AppleIcon className="size-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-base font-bold tracking-tight text-foreground leading-none">
                {siteConfig.name}
              </span>
              <span className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                Panel Pengelola
              </span>
            </div>
          </Link>
          <Badge className="hidden sm:inline-flex bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-300 gap-1 text-[11px]">
            <ShieldCheckIcon className="size-3" />
            Admin
          </Badge>
        </div>

        {/* Navigasi Tab Admin */}
        <nav className="hidden md:flex items-center gap-1 overflow-x-auto scrollbar-none">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href)

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                  isActive
                    ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <item.icon className="size-4" />
                <span>{item.label}</span>
              </Link>
            )
          })}
        </nav>

        {/* Aksi Kanan */}
        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors px-2.5 py-1.5 rounded-xl hover:bg-muted"
          >
            <StoreIcon className="size-3.5" />
            <span>Lihat Toko Publik</span>
          </Link>

          <ThemeToggle />

          {/* Info Admin & Tombol Keluar */}
          <div className="flex items-center gap-2 pl-2 border-l">
            {session?.user && (
              <div className="hidden lg:flex flex-col text-right">
                <span className="text-xs font-semibold text-foreground line-clamp-1 max-w-[120px]">
                  {session.user.name ?? "Pengelola"}
                </span>
                <span className="text-[10px] text-muted-foreground line-clamp-1 max-w-[120px]">
                  {session.user.email}
                </span>
              </div>
            )}

            <Button
              variant="outline"
              size="sm"
              onClick={handleSignOut}
              className="gap-1.5 rounded-xl text-xs text-muted-foreground hover:text-destructive hover:border-destructive/30"
              title="Keluar dari Panel Admin"
            >
              <LogOutIcon className="size-3.5" />
              <span className="hidden sm:inline">Keluar</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Navigasi Mobile Bar Bawah Header */}
      <div className="flex md:hidden overflow-x-auto border-t px-4 py-2 gap-2 scrollbar-none">
        {NAV_ITEMS.map((item) => {
          const isActive =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href)

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold shrink-0 transition-colors ${
                isActive
                  ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <item.icon className="size-3.5" />
              <span>{item.label}</span>
            </Link>
          )
        })}
      </div>
    </header>
  )
}
