// DRAFT dari repo GitHub JEK642. Deskripsi diambil dari kalimat di GitHub-mu sendiri.
// Yang bertanda TODO perlu kamu lengkapi (tanggal, hasil, gambar, tech stack asli).
// Field: id, title, summary, stack (wajib); image, date, type, github, details (opsional).
export const PROJECTS = [
  {
    id: "kamal-supplies",
    title: "Kamal Supplies: B2B Supplier Website",
    summary: "B2B supplier website for fresh vegetables, fruits, and kitchen essentials.",
    image: "/projects/kamal-supplies.png",          // TODO: screenshot, rasio 16:10
    stack: ["JavaScript"],                           // TODO: tambah (React? CSS? dll.)
    github: "https://github.com/JEK642/Supllier_Web",
    details: [
      { label: "What it is", text: "A modern B2B supplier website focused on delivering fresh vegetables, fruits, and kitchen essentials to restaurants, cafes, hotels, and businesses." },
      // TODO: { label: "Result", text: "..." }
    ],
  },
  {
    id: "auto-po-maker",
    title: "Auto PO Maker",
    summary: "Telegram-based system that generates purchase orders quickly.",
    image: "/projects/auto-po-maker.png",           // TODO: screenshot chat bot / hasil PO
    stack: ["JavaScript", "Telegram Bot"],
    github: "https://github.com/JEK642/Auto-PO-Maker",
    details: [
      { label: "What it is", text: "A Telegram-based automation system for generating purchase orders quickly and efficiently." },
      // TODO: Problem (sebelumnya bagaimana?), Result (hemat berapa waktu?)
    ],
  },
  {
    id: "invoice-auto",
    title: "Invoice Auto",
    summary: "Automation system that generates invoices and transaction receipts instantly.",
    image: "/projects/invoice-auto.png",            // TODO
    stack: ["JavaScript", "Automation"],
    github: "https://github.com/JEK642/Invoice-Auto",
    details: [
      { label: "What it is", text: "An automation system for generating invoices and transaction receipts instantly." },
      // TODO: Problem, Result
    ],
  },
  {
    id: "xauusd-bot",
    title: "XAUUSD Market Bot",
    summary: "Bot that monitors gold price movement with realtime alerts and custom trading conditions.",
    image: "/projects/xauusd-bot.png",              // TODO
    stack: ["Python", "Automation"],
    github: "https://github.com/JEK642/Xauusd_Bot",
    details: [
      { label: "What it is", text: "An automation bot for monitoring XAUUSD market movement, with realtime alerts and custom trading conditions." },
    ],
  },
  {
    id: "elderly-health-app",
    title: "Elderly Health App: UX Research",
    summary: "Final-thesis UX research and accessible design for elderly users.",
    image: "/projects/elderly-health-preview.png",
    type: "Final thesis",
    stack: ["Figma", "UX Research", "Accessibility", "Prototyping"],
    github: null,
    details: [
      { label: "What it is", text: "UX research and accessible design for a health application aimed at elderly users, with wireframes and prototypes made in Figma." },
    ],
  },
];