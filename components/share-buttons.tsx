"use client"

interface Props {
  url: string
  text: string
}

export default function ShareButtons({ url, text }: Props) {
  const enc = encodeURIComponent
  const platforms = [
    { id: "wa",  label: "واتساب",   bg: "#25D366", href: `https://wa.me/?text=${enc(text + " " + url)}` },
    { id: "tg",  label: "تيليجرام", bg: "#0088cc", href: `https://t.me/share/url?url=${enc(url)}&text=${enc(text)}` },
    { id: "fb",  label: "فيسبوك",   bg: "#1877F2", href: `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}` },
    { id: "ig",  label: "إنستجرام", bg: "linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)", href: `https://instagram.com` },
  ]

  return (
    <div className="flex flex-wrap justify-center gap-3">
      {platforms.map(p => (
        <a
          key={p.id}
          href={p.href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-bold text-sm hover:opacity-90 transition hover:-translate-y-0.5 shadow"
          style={{ background: p.bg }}
        >
          {p.label}
        </a>
      ))}
    </div>
  )
}
