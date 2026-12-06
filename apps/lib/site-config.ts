export const siteConfig = {
  name: "Yura Sera",
  description: "Toko buah segar pilihan, manis dan berkualitas langsung diantar ke rumah",
  contact: {
    whatsappNumber: "6281373472368",
    whatsappDisplay: "+62 813-7347-2368",
    whatsappPhone: "0813-7347-2368",
    whatsappUrl: "https://wa.me/6281373472368",
    email: "cs@yurasera.id",
    hours: "Setiap Hari (08.00 - 20.00 WIB)",
  },
} as const

export function getStoreWhatsappUrl(message?: string): string {
  if (!message) return siteConfig.contact.whatsappUrl
  return `${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(message)}`
}
