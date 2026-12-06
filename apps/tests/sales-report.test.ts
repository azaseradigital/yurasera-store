import assert from "node:assert/strict"
import { describe, it } from "node:test"

interface MockOrder {
  _id: string
  statusPembayaran: "BELUM_DIKONFIRMASI" | "LUNAS" | "DIBATALKAN"
  totalPembayaran: number
  waktuPesanan: number
  items: Array<{
    nama: string
    satuan: "kg" | "gram" | "buah" | "paket"
    kuantitas: number
    subtotal: number
  }>
}

function calculateSalesReportLogic(orders: MockOrder[], now: number) {
  // Hanya ambil pesanan yang berstatus LUNAS
  const lunasOrders = orders.filter((o) => o.statusPembayaran === "LUNAS")

  const oneDayAgo = now - 24 * 60 * 60 * 1000
  const oneWeekAgo = now - 7 * 24 * 60 * 60 * 1000
  const oneMonthAgo = now - 30 * 24 * 60 * 60 * 1000

  let omzetHariIni = 0
  let omzetMingguIni = 0
  let omzetBulanIni = 0
  let totalOmzet = 0

  const fruitMap = new Map<
    string,
    { nama: string; satuan: string; totalKuantitas: number; totalPenjualan: number }
  >()

  for (const order of lunasOrders) {
    const val = order.totalPembayaran
    totalOmzet += val

    if (order.waktuPesanan >= oneDayAgo) {
      omzetHariIni += val
    }
    if (order.waktuPesanan >= oneWeekAgo) {
      omzetMingguIni += val
    }
    if (order.waktuPesanan >= oneMonthAgo) {
      omzetBulanIni += val
    }

    for (const item of order.items) {
      const existing = fruitMap.get(item.nama)
      if (existing) {
        existing.totalKuantitas += item.kuantitas
        existing.totalPenjualan += item.subtotal
      } else {
        fruitMap.set(item.nama, {
          nama: item.nama,
          satuan: item.satuan,
          totalKuantitas: item.kuantitas,
          totalPenjualan: item.subtotal,
        })
      }
    }
  }

  const buahTerlaris = Array.from(fruitMap.values()).sort(
    (a, b) => b.totalKuantitas - a.totalKuantitas
  )

  const aov = lunasOrders.length > 0 ? Math.round(totalOmzet / lunasOrders.length) : 0

  return {
    omzetHariIni,
    omzetMingguIni,
    omzetBulanIni,
    totalOmzet,
    totalTransaksiLunas: lunasOrders.length,
    aov,
    buahTerlaris,
  }
}

describe("Yura Sera - Sales Report & Analytics Unit Tests", () => {
  const now = 1761350000000 // base timestamp

  it("hanya menghitung omzet dari transaksi yang berstatus LUNAS", () => {
    const orders: MockOrder[] = [
      {
        _id: "1",
        statusPembayaran: "LUNAS",
        totalPembayaran: 100000,
        waktuPesanan: now - 1000,
        items: [{ nama: "Alpukat", satuan: "kg", kuantitas: 2, subtotal: 60000 }],
      },
      {
        _id: "2",
        statusPembayaran: "BELUM_DIKONFIRMASI",
        totalPembayaran: 75000,
        waktuPesanan: now - 2000,
        items: [{ nama: "Mangga", satuan: "kg", kuantitas: 1, subtotal: 35000 }],
      },
      {
        _id: "3",
        statusPembayaran: "DIBATALKAN",
        totalPembayaran: 50000,
        waktuPesanan: now - 3000,
        items: [{ nama: "Jeruk", satuan: "kg", kuantitas: 2, subtotal: 50000 }],
      },
    ]

    const report = calculateSalesReportLogic(orders, now)
    // Hanya pesanan id 1 yang lunas (100.000)
    assert.equal(report.totalOmzet, 100000)
    assert.equal(report.totalTransaksiLunas, 1)
  })

  it("mengelompokkan omzet berdasarkan rentang waktu harian, mingguan, dan bulanan", () => {
    const orders: MockOrder[] = [
      // Hari ini (12 jam lalu)
      {
        _id: "today",
        statusPembayaran: "LUNAS",
        totalPembayaran: 50000,
        waktuPesanan: now - 12 * 60 * 60 * 1000,
        items: [],
      },
      // 3 hari lalu (masuk minggu & bulan ini, tidak masuk hari ini)
      {
        _id: "this_week",
        statusPembayaran: "LUNAS",
        totalPembayaran: 80000,
        waktuPesanan: now - 3 * 24 * 60 * 60 * 1000,
        items: [],
      },
      // 15 hari lalu (masuk bulan ini, tidak masuk minggu ini)
      {
        _id: "this_month",
        statusPembayaran: "LUNAS",
        totalPembayaran: 120000,
        waktuPesanan: now - 15 * 24 * 60 * 60 * 1000,
        items: [],
      },
      // 45 hari lalu (tidak masuk bulan ini)
      {
        _id: "old",
        statusPembayaran: "LUNAS",
        totalPembayaran: 200000,
        waktuPesanan: now - 45 * 24 * 60 * 60 * 1000,
        items: [],
      },
    ]

    const report = calculateSalesReportLogic(orders, now)
    assert.equal(report.omzetHariIni, 50000)
    assert.equal(report.omzetMingguIni, 50000 + 80000) // 130.000
    assert.equal(report.omzetBulanIni, 50000 + 80000 + 120000) // 250.000
    assert.equal(report.totalOmzet, 50000 + 80000 + 120000 + 200000) // 450.000
  })

  it("mengagregasi volume dan nominal buah terlaris secara akurat", () => {
    const orders: MockOrder[] = [
      {
        _id: "o1",
        statusPembayaran: "LUNAS",
        totalPembayaran: 100000,
        waktuPesanan: now - 1000,
        items: [
          { nama: "Mangga Harum Manis", satuan: "kg", kuantitas: 3, subtotal: 75000 },
          { nama: "Apel Fuji", satuan: "kg", kuantitas: 1, subtotal: 40000 },
        ],
      },
      {
        _id: "o2",
        statusPembayaran: "LUNAS",
        totalPembayaran: 120000,
        waktuPesanan: now - 2000,
        items: [
          { nama: "Mangga Harum Manis", satuan: "kg", kuantitas: 2, subtotal: 50000 },
          { nama: "Jeruk Sunkist", satuan: "kg", kuantitas: 4, subtotal: 100000 },
        ],
      },
    ]

    const report = calculateSalesReportLogic(orders, now)
    // Mangga: 3 + 2 = 5 kg
    // Jeruk: 4 kg
    // Apel: 1 kg
    assert.equal(report.buahTerlaris[0].nama, "Mangga Harum Manis")
    assert.equal(report.buahTerlaris[0].totalKuantitas, 5)
    assert.equal(report.buahTerlaris[0].totalPenjualan, 125000)

    assert.equal(report.buahTerlaris[1].nama, "Jeruk Sunkist")
    assert.equal(report.buahTerlaris[1].totalKuantitas, 4)
  })

  it("menghitung rata-rata nilai transaksi (AOV) dan menangani kondisi tanpa data", () => {
    const emptyReport = calculateSalesReportLogic([], now)
    assert.equal(emptyReport.aov, 0)
    assert.equal(emptyReport.totalTransaksiLunas, 0)

    const orders: MockOrder[] = [
      { _id: "1", statusPembayaran: "LUNAS", totalPembayaran: 100000, waktuPesanan: now, items: [] },
      { _id: "2", statusPembayaran: "LUNAS", totalPembayaran: 200000, waktuPesanan: now, items: [] },
    ]
    const report = calculateSalesReportLogic(orders, now)
    assert.equal(report.aov, 150000)
  })
})
