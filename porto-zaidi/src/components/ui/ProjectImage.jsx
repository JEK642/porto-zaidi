import { useState } from "react";

// Gambar project. Kalau file tidak ada, tampil kotak berisi judul (bukan gambar rusak).
export default function ProjectImage({ src, title, className }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return <span className={`${className} img-fallback`}>{title}</span>;
  return <img className={className} src={src} alt="" loading="lazy" onError={() => setFailed(true)} />;
}