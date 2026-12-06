import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"
import { describe, it } from "node:test"
import { fileURLToPath } from "node:url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

describe("Yura Sera - Operational Readiness & Backup Invariants", () => {
  const rootDir = path.resolve(__dirname, "../..")
  const appsDir = path.resolve(__dirname, "..")

  it("memastikan berkas .gitignore di root dan apps mengabaikan arsip ekspor backup (*.zip dan backup-*)", () => {
    const rootGitignore = fs.readFileSync(path.join(rootDir, ".gitignore"), "utf-8")
    assert.ok(rootGitignore.includes("*.zip"), "Root .gitignore harus mengabaikan *.zip")
    assert.ok(rootGitignore.includes("backup-*"), "Root .gitignore harus mengabaikan backup-*")

    const appsGitignore = fs.readFileSync(path.join(appsDir, ".gitignore"), "utf-8")
    assert.ok(appsGitignore.includes("*.zip"), "Apps .gitignore harus mengabaikan *.zip")
    assert.ok(appsGitignore.includes("backup-*"), "Apps .gitignore harus mengabaikan backup-*")
  })

  it("memastikan dokumen Runbook Backup & Recovery tersedia dengan instruksi lengkap", () => {
    const runbookPath = path.join(rootDir, "docs", "runbook-backup-recovery.md")
    assert.ok(fs.existsSync(runbookPath), "docs/runbook-backup-recovery.md harus ada")

    const content = fs.readFileSync(runbookPath, "utf-8")
    assert.ok(content.includes("npx convex export"), "Harus memuat perintah export")
    assert.ok(content.includes("npx convex import"), "Harus memuat perintah import restore")
    assert.ok(content.includes("RPO"), "Harus mendefinisikan Recovery Point Objective")
    assert.ok(content.includes("PII"), "Harus memuat peringatan perlindungan data pribadi")
  })

  it("memastikan dokumen Setup Domain & Deployment tersedia dengan checklist variabel lingkungan", () => {
    const domainDocPath = path.join(rootDir, "docs", "setup-domain-dan-deployment.md")
    assert.ok(fs.existsSync(domainDocPath), "docs/setup-domain-dan-deployment.md harus ada")

    const content = fs.readFileSync(domainDocPath, "utf-8")
    assert.ok(content.includes("NEXT_PUBLIC_CONVEX_URL"), "Harus mencantumkan NEXT_PUBLIC_CONVEX_URL")
    assert.ok(content.includes("BETTER_AUTH_SECRET"), "Harus mencantumkan BETTER_AUTH_SECRET")
    assert.ok(content.includes("ADMIN_EMAILS"), "Harus mencantumkan ADMIN_EMAILS")
    assert.ok(content.includes("yurasera.id"), "Harus mencantumkan domain resmi toko")
    assert.ok(content.includes("1.000.000 panggilan"), "Harus memuat batasan kuota layanan Convex")
  })
})
