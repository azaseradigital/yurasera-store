import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"
import { describe, it } from "node:test"
import { fileURLToPath } from "node:url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

describe("Yura Sera - Cloudflare Pages (OpenNext) Configuration Invariants", () => {
  const rootDir = path.resolve(__dirname, "../..")
  const appsDir = path.resolve(__dirname, "..")

  it("memastikan berkas apps/wrangler.jsonc ada dan terkonfigurasi dengan benar untuk Cloudflare Pages/Worker", () => {
    const wranglerPath = path.join(appsDir, "wrangler.jsonc")
    assert.ok(fs.existsSync(wranglerPath), "apps/wrangler.jsonc harus ada")

    const content = fs.readFileSync(wranglerPath, "utf-8")
    assert.ok(content.includes(".open-next/worker.js"), "Main entry point harus mengarah ke .open-next/worker.js")
    assert.ok(content.includes("nodejs_compat"), "Compatibility flags harus memuat nodejs_compat")
    assert.ok(content.includes(".open-next/assets"), "Assets binding harus mengarah ke .open-next/assets")
  })

  it("memastikan berkas apps/open-next.config.ts ada dan memuat konfigurasi cloudflare-node wrapper", () => {
    const openNextPath = path.join(appsDir, "open-next.config.ts")
    assert.ok(fs.existsSync(openNextPath), "apps/open-next.config.ts harus ada")

    const content = fs.readFileSync(openNextPath, "utf-8")
    assert.ok(content.includes("cloudflare-node"), "Wrapper harus cloudflare-node")
    assert.ok(content.includes("cloudflare-edge"), "Middleware wrapper harus cloudflare-edge")
    assert.ok(content.includes("node:crypto"), "Edge externals harus memuat node:crypto")
  })

  it("memastikan apps/package.json memiliki script build:cf untuk kompilasi Cloudflare", () => {
    const pkgPath = path.join(appsDir, "package.json")
    const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf-8"))

    assert.ok(pkg.scripts["build:cf"], "Script build:cf harus ada di package.json")
    assert.equal(pkg.scripts["build:cf"], "opennextjs-cloudflare build")
  })

  it("memastikan wrangler.jsonc di root repo menunjuk artefak apps/.open-next agar build Cloudflare memakai root default", () => {
    const rootWranglerPath = path.join(rootDir, "wrangler.jsonc")
    assert.ok(fs.existsSync(rootWranglerPath), "wrangler.jsonc di root repo harus ada")

    const rootWrangler = JSON.parse(fs.readFileSync(rootWranglerPath, "utf-8"))
    const appWrangler = JSON.parse(fs.readFileSync(path.join(appsDir, "wrangler.jsonc"), "utf-8"))

    assert.equal(rootWrangler.name, appWrangler.name, "Nama Worker root harus sama dengan apps/wrangler.jsonc")
    assert.equal(rootWrangler.main, "apps/.open-next/worker.js")
    assert.deepEqual(rootWrangler.assets, { directory: "apps/.open-next/assets", binding: "ASSETS" })
    assert.equal(rootWrangler.build.command, "npm run build:cf")
    assert.ok(rootWrangler.compatibility_flags.includes("nodejs_compat"))
  })

  it("memastikan root package.json memasang workspace apps dan script build:cf", () => {
    const pkg = JSON.parse(fs.readFileSync(path.join(rootDir, "package.json"), "utf-8"))

    assert.deepEqual(pkg.workspaces, ["apps"], "Root package.json harus mendeklarasikan workspace apps")
    assert.equal(pkg.scripts["build:cf"], "npm --prefix apps run build:cf")
  })

  it("memastikan berkas .gitignore dan apps/eslint.config.mjs mengabaikan folder build .open-next dan .wrangler", () => {
    const rootGitignore = fs.readFileSync(path.join(rootDir, ".gitignore"), "utf-8")
    assert.ok(rootGitignore.includes(".open-next/"), "Root .gitignore harus mengabaikan .open-next/")
    assert.ok(rootGitignore.includes(".wrangler/"), "Root .gitignore harus mengabaikan .wrangler/")

    const eslintConfig = fs.readFileSync(path.join(appsDir, "eslint.config.mjs"), "utf-8")
    assert.ok(eslintConfig.includes(".open-next/**"), "eslint.config.mjs harus mengabaikan .open-next/**")
    assert.ok(eslintConfig.includes(".wrangler/**"), "eslint.config.mjs harus mengabaikan .wrangler/**")
  })
})
