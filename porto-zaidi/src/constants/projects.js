// DRAFT dari repo GitHub JEK642. Deskripsi diambil dari kalimat di GitHub-mu sendiri.
// Yang bertanda TODO perlu kamu lengkapi (tanggal, hasil, gambar, tech stack asli).
// Field: id, title, summary, stack (wajib); image, date, type, github, details (opsional).
export const PROJECTS = [
  {
    id: "kamal-supplies",
    title: "Kamal Supplies: B2B Supplier Website",
    summary: "B2B supplier website for fresh vegetables, fruits, and kitchen essentials.",
    image: "kamal-supplies.png",          // TODO: screenshot, rasio 16:10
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
    image: "auto-po-maker.png",           // TODO: screenshot chat bot / hasil PO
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
    image: "invoice-auto.png",            // TODO
    stack: ["JavaScript", "Automation"],
    github: "https://github.com/JEK642/Invoice-Auto",
    details: [
      { label: "What it is", text: "An automation system for generating invoices and transaction receipts instantly." },
      // TODO: Problem, Result
    ],
  },
    {
    id: "fitplate-ai",
    title: "FitPlate AI",
    summary: "Food tracking app that recognizes meals from photos and tracks daily nutrition.",
    image: "fitplate-ai.png",
    type: "Personal project",
    // date: "TODO",
    stack: ["React", "FastAPI", "Supabase", "TypeScript", "Tailwind", "ONNX"],
    github: "https://github.com/JEK642/fitplate-AI",
    details: [
      { label: "What it is", text: "A food tracking app with AI food recognition. Users scan a meal, log it, and see daily nutrition summaries against their goals." },
      { label: "What I built", text: "The full stack: a React and TypeScript frontend, a FastAPI backend, a Supabase PostgreSQL database with row-level security, and a MobileNetV3 model served as ONNX through a /predict endpoint. Guests can start with local storage and migrate their data when they sign up." },
      { label: "Status", text: "In development. The model is still being improved with more food photos." },
    ],
  },
];