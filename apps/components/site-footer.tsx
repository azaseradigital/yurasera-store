import Link from "next/link"
import {
  ClockIcon,
  LeafIcon,
  MailIcon,
  MessageCircleIcon,
  PhoneIcon,
  ShieldCheckIcon,
} from "lucide-react"

import { siteConfig, getStoreWhatsappUrl } from "@/lib/site-config"

export function SiteFooter() {
  const currentYear = new Date().getFullYear()

  return (
    <>
      <footer id="kontak" className="mt-auto bg-[#06472e] pt-12 pb-8 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-8 pb-10 sm:grid-cols-2 lg:grid-cols-4">
            {/* Kolom 1: Brand & Logo Resmi */}
            <div>
              <div className="flex items-center gap-2.5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/logo_yurabuah.png"
                  alt="Logo Yura Sera"
                  className="size-11 object-contain rounded-full bg-white/10 p-0.5"
                />
                <div>
                  <span className="block text-lg font-black tracking-wider text-white">
                    {siteConfig.name.toUpperCase()}
                  </span>
                  <span className="block text-[11px] text-[#d5e5d8] italic">
                    Buah Segar, Hidup Lebih Sehat
                  </span>
                </div>
              </div>
              <p className="mt-3.5 text-xs leading-relaxed text-[#dcebe0]">
                {siteConfig.description}. Menyediakan buah lokal dan impor bermutu tinggi untuk kesehatan keluarga Anda.
              </p>
              <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-[#ffc928]">
                <LeafIcon className="size-4 shrink-0 text-[#ffc928]" />
                <span>Buah Segar Setiap Hari</span>
              </div>
            </div>

            {/* Kolom 2: Navigasi Toko */}
            <div>
              <h4 className="mb-3.5 text-sm font-bold text-white uppercase tracking-wider">
                Navigasi
              </h4>
              <ul className="space-y-2.5 text-xs text-[#dcebe0]">
                <li>
                  <Link href="/#tentang" className="transition-colors hover:text-white hover:underline">
                    Tentang Kami
                  </Link>
                </li>
                <li>
                  <Link href="/#produk" className="transition-colors hover:text-white hover:underline">
                    Katalog Buah
                  </Link>
                </li>
                <li>
                  <Link href="/#promo" className="transition-colors hover:text-white hover:underline">
                    Promo Spesial
                  </Link>
                </li>
                <li>
                  <Link href="/pesanan" className="transition-colors hover:text-white hover:underline">
                    Pelacakan Pesanan
                  </Link>
                </li>
              </ul>
            </div>

            {/* Kolom 3: Layanan & Kebijakan Legal */}
            <div>
              <h4 className="mb-3.5 text-sm font-bold text-white uppercase tracking-wider">
                Kebijakan & Bantuan
              </h4>
              <ul className="space-y-2.5 text-xs text-[#dcebe0]">
                <li>
                  <Link
                    href="/kebijakan-privasi"
                    className="flex items-center gap-1.5 transition-colors hover:text-white hover:underline"
                  >
                    <ShieldCheckIcon className="size-3.5 shrink-0 text-[#dcebe0]" />
                    <span>Kebijakan Privasi</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/syarat-ketentuan"
                    className="flex items-center gap-1.5 transition-colors hover:text-white hover:underline"
                  >
                    <LeafIcon className="size-3.5 shrink-0 text-[#dcebe0]" />
                    <span>Syarat & Ketentuan Layanan</span>
                  </Link>
                </li>
                <li>
                  <a
                    href={getStoreWhatsappUrl("Halo Admin Yura Sera, saya ingin bertanya seputar pengiriman dan garansi buah")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-white hover:underline"
                  >
                    Bantuan WhatsApp
                  </a>
                </li>
              </ul>
            </div>

            {/* Kolom 4: Kontak Toko Resmi */}
            <div>
              <h4 className="mb-3.5 text-sm font-bold text-white uppercase tracking-wider">
                Kontak Toko
              </h4>
              <ul className="space-y-2.5 text-xs text-[#dcebe0]">
                <li className="flex items-start gap-2">
                  <PhoneIcon className="size-3.5 shrink-0 mt-0.5 text-[#ffc928]" />
                  <span>WhatsApp: {siteConfig.contact.whatsappDisplay}</span>
                </li>
                <li className="flex items-start gap-2">
                  <MailIcon className="size-3.5 shrink-0 mt-0.5 text-[#ffc928]" />
                  <span>Email: {siteConfig.contact.email}</span>
                </li>
                <li className="flex items-start gap-2">
                  <ClockIcon className="size-3.5 shrink-0 mt-0.5 text-[#ffc928]" />
                  <span>Layanan: {siteConfig.contact.hours}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Baris Bawah / Copyright */}
          <div className="border-t border-white/15 pt-5 text-center text-xs text-[#cfe0d3]">
            © {currentYear} {siteConfig.name.toUpperCase()}. Seluruh hak cipta dilindungi undang-undang.
          </div>
        </div>
      </footer>

      {/* Tombol Melayang WhatsApp Toko (Aksesibel di seluruh halaman) */}
      <aside className="fixed bottom-5 right-5 z-40">
        <a
          href={getStoreWhatsappUrl("Halo Admin Yura Sera, saya ingin bertanya seputar pesanan buah segar")}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-full bg-[#075b38] px-4 py-2.5 text-xs sm:text-sm font-bold text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#0b7446] active:scale-95 focus:outline-hidden focus:ring-2 focus:ring-white"
          aria-label="Tanya Buah via WhatsApp"
        >
          <MessageCircleIcon className="size-5" />
          <span className="hidden sm:inline">Tanya via WhatsApp</span>
          <span className="sm:hidden">WhatsApp</span>
        </a>
      </aside>
    </>
  )
}
