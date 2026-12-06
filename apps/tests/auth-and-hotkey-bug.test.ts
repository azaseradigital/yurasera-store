import assert from "node:assert/strict"
import { describe, it } from "node:test"

// Logika dari theme-provider.tsx untuk diverifikasi secara headless
function isTypingTarget(target: { isContentEditable?: boolean; tagName?: string } | null | undefined): boolean {
  if (!target) return false
  return Boolean(
    target.isContentEditable ||
    target.tagName === "INPUT" ||
    target.tagName === "TEXTAREA" ||
    target.tagName === "SELECT"
  )
}

function processThemeHotkey(
  event: {
    defaultPrevented?: boolean
    repeat?: boolean
    metaKey?: boolean
    ctrlKey?: boolean
    altKey?: boolean
    key?: string | undefined
    target?: { isContentEditable?: boolean; tagName?: string }
  },
  currentTheme: "light" | "dark"
): "light" | "dark" | null {
  // 1. Cek typing target terlebih dahulu
  if (isTypingTarget(event.target)) {
    return null
  }

  // 2. Cek defaultPrevented atau repeat
  if (event.defaultPrevented || event.repeat) {
    return null
  }

  // 3. Cek modifier keys
  if (event.metaKey || event.ctrlKey || event.altKey) {
    return null
  }

  // 4. Cek keberadaan key dan tombol 'd' secara aman (tanpa uncaught TypeError pada undefined)
  if (!event.key || event.key.toLowerCase() !== "d") {
    return null
  }

  return currentTheme === "dark" ? "light" : "dark"
}

// Logika wildcard origin matching yang digunakan Better Auth
function matchOriginPattern(url: string, pattern: string): boolean {
  if (pattern.includes("*")) {
    const regex = new RegExp("^" + pattern.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace("\\*", ".*") + "$")
    return regex.test(url)
  }
  return url === pattern
}

describe("Theme Hotkey and Origin Protection Bug Regression Tests", () => {
  it("tidak melempar TypeError saat event.key bernilai undefined (misal pada autofill atau keyboard virtual)", () => {
    assert.doesNotThrow(() => {
      const result = processThemeHotkey({ key: undefined, target: { tagName: "BODY" } }, "light")
      assert.strictEqual(result, null)
    })
  })

  it("mengabaikan penekanan tombol saat pengguna sedang mengetik di input, textarea, atau select", () => {
    const inputTargets = [
      { tagName: "INPUT" },
      { tagName: "TEXTAREA" },
      { tagName: "SELECT" },
      { isContentEditable: true, tagName: "DIV" },
    ]

    for (const target of inputTargets) {
      const result = processThemeHotkey({ key: "d", target }, "light")
      assert.strictEqual(result, null, `Target ${target.tagName} seharusnya diabaikan`)
    }
  })

  it("mengganti tema saat tombol 'd' atau 'D' ditekan di luar elemen input formulir", () => {
    const lightToDark = processThemeHotkey({ key: "d", target: { tagName: "BODY" } }, "light")
    assert.strictEqual(lightToDark, "dark")

    const darkToLight = processThemeHotkey({ key: "D", target: { tagName: "BODY" } }, "dark")
    assert.strictEqual(darkToLight, "light")
  })

  it("mengabaikan tombol 'd' jika dikombinasikan dengan modifier Ctrl / Alt / Meta", () => {
    const withCtrl = processThemeHotkey({ key: "d", ctrlKey: true, target: { tagName: "BODY" } }, "light")
    assert.strictEqual(withCtrl, null)

    const withAlt = processThemeHotkey({ key: "d", altKey: true, target: { tagName: "BODY" } }, "light")
    assert.strictEqual(withAlt, null)

    const withMeta = processThemeHotkey({ key: "d", metaKey: true, target: { tagName: "BODY" } }, "light")
    assert.strictEqual(withMeta, null)
  })

  it("mencocokkan port lokal development yang dinamis (3000, 3001, 3002) melalui trustedOrigins", () => {
    const trustedPatterns = [
      "http://localhost:3000",
      "http://localhost:*",
      "http://127.0.0.1:*",
    ]

    const testOrigins = [
      { origin: "http://localhost:3000", expected: true },
      { origin: "http://localhost:3001", expected: true },
      { origin: "http://localhost:3002", expected: true },
      { origin: "http://127.0.0.1:3001", expected: true },
      { origin: "https://malicious-site.com", expected: false },
    ]

    for (const { origin, expected } of testOrigins) {
      const isAllowed = trustedPatterns.some((pattern) => matchOriginPattern(origin, pattern))
      assert.strictEqual(isAllowed, expected, `Origin ${origin} seharusnya ${expected ? "diterima" : "ditolak"}`)
    }
  })
})
