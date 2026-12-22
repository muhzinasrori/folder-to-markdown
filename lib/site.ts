// ============================================================
// KONFIGURASI SITUS — SUMBER TUNGGAL (single source of truth)
// Semua file SEO (layout, sitemap, robots, manifest, og-image)
// membaca dari file ini. Jadi kamu cuma perlu edit DI SINI.
//
// WAJIB GANTI sebelum deploy: baris `url` di bawah!
// ============================================================

export const siteConfig = {
  // ★★★ WAJIB DIGANTI ★★★
  // Domain asli kamu. Pakai https, TANPA garis miring di akhir.
  // Contoh subdomain Vercel : "https://folder-to-markdown.vercel.app"
  // Contoh custom domain    : "https://foldertomarkdown.com"
  url: "https://folder-to-markdown-mhzn.vercel.app",

  // Nama situs (muncul di tab browser, hasil pencarian Google,
  // dan judul share WhatsApp/Twitter)
  name: "FolderToMarkdownV2",

  // Deskripsi utama — usahakan <= 160 karakter biar tidak
  // terpotong "..." di hasil pencarian Google.
  description:
    "Convert yout project folder structures & code into a single Markdown document in one click. Free!",

  // Kata kunci target. Catatan jujur: Google mengabaikan meta
  // keywords, TAPI ini tetap berguna untuk Bing & sebagai
  // panduan konsistensi kata kunci di title/description/konten.
  keywords: [
    // Core English Keywords (Global)
    "folder to markdown",
    "convert folder to markdown",
    "folder to md converter",
    "repo to markdown",
    "codebase to markdown",
    "repository to markdown online",
    "directory to markdown generator",
    "local folder code extractor",
    "ascii tree folder generator",

    // AI & LLM Context Keywords (High Intent)
    "markdown for AI LLM",
    "codebase to markdown for chatgpt",
    "convert repo to claude context",
    "source code bundler for ai",
    "feed project to llm",

    // Indonesian Keywords (Local SEO)
    "konverter folder ke markdown",
    "kode ke markdown",
    "generator markdown online",
    "dokumentasi kode otomatis",
    "ekstrak kode project",
    "project bundler markdown"
  ],

  // Ganti dengan nama/handle kamu kalau mau (opsional).
  author: "Muhzinul Asrori",

  locale: "en_US",
} as const;