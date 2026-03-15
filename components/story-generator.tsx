"use client"

import { useRef } from "react"

const STORY_CONTENT = [
  { label: "دعاء المذاكرة", text: "اللهم إني أسألك فهم النبيين،\nوحفظ المرسلين،\nوالملائكة المقربين." },
  { label: "دعاء التسهيل", text: "اللهم لا سهل إلا ما جعلته سهلاً،\nوأنت تجعل الحزن إذا شئت سهلاً." },
  { label: "آية النجاح", text: "﴿رَبِّ اشْرَحْ لِي صَدْرِي\nوَيَسِّرْ لِي أَمْرِي﴾" },
]

export default function StoryGenerator() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  function generateStory(content: { label: string; text: string }) {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // 1080x1920 Instagram story ratio (scaled down 50% for performance)
    canvas.width  = 540
    canvas.height = 960

    // Background gradient
    const grad = ctx.createLinearGradient(0, 0, 0, 960)
    grad.addColorStop(0, "#0b3b6f")
    grad.addColorStop(1, "#07254a")
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, 540, 960)

    // Decorative circles
    ctx.save()
    ctx.globalAlpha = 0.07
    ctx.fillStyle = "#fff"
    ctx.beginPath(); ctx.arc(480, 100, 200, 0, Math.PI * 2); ctx.fill()
    ctx.beginPath(); ctx.arc(60,  860, 160, 0, Math.PI * 2); ctx.fill()
    ctx.restore()

    // Top label
    ctx.globalAlpha = 0.3
    ctx.fillStyle = "#3B6E47"
    ctx.fillRect(0, 0, 540, 6)
    ctx.globalAlpha = 1

    // Logo text
    ctx.fillStyle = "#ffffff"
    ctx.font = "bold 30px Cairo, Arial"
    ctx.textAlign = "center"
    ctx.fillText("ToQuiz  |  توكويز", 270, 90)

    ctx.font = "16px Cairo, Arial"
    ctx.fillStyle = "#a7c9e8"
    ctx.fillText("منصة تعليمية لجيل التوجيهي", 270, 120)

    // Divider
    ctx.strokeStyle = "#3B6E47"
    ctx.lineWidth = 2
    ctx.beginPath(); ctx.moveTo(80, 145); ctx.lineTo(460, 145); ctx.stroke()

    // Label badge
    ctx.fillStyle = "#3B6E47"
    ctx.beginPath()
    ctx.roundRect(170, 180, 200, 44, 22)
    ctx.fill()
    ctx.fillStyle = "#fff"
    ctx.font = "bold 18px Cairo, Arial"
    ctx.fillText(content.label, 270, 208)

    // Main text
    ctx.fillStyle = "#ffffff"
    ctx.font = "bold 28px Cairo, Arial"
    ctx.textAlign = "center"
    const lines = content.text.split("\n")
    lines.forEach((line, i) => {
      ctx.fillText(line, 270, 360 + i * 55)
    })

    // Website URL
    ctx.fillStyle = "#a7c9e8"
    ctx.font = "16px Cairo, Arial"
    ctx.fillText("toquiz.online", 270, 870)
    ctx.fillStyle = "#3B6E47"
    ctx.font = "bold 14px Cairo, Arial"
    ctx.fillText("ابدأ تدريبك الآن", 270, 900)

    // Download
    const link = document.createElement("a")
    link.download = `toquiz-story-${content.label}.jpg`
    link.href = canvas.toDataURL("image/jpeg", 0.92)
    link.click()
  }

  return (
    <section className="bg-gradient-to-br from-[#0b3b6f] to-[#07254a] rounded-2xl p-6 text-white text-center">
      <div className="text-3xl mb-2">📸</div>
      <h2 className="text-lg font-black mb-1">شارك على ستوري إنستجرام</h2>
      <p className="text-blue-200 text-sm mb-5">
        اختر دعاءً أو آية وحمّل صورة جاهزة بمقاس ستوري إنستجرام (1080×1920)
      </p>

      <div className="flex flex-wrap justify-center gap-3">
        {STORY_CONTENT.map(c => (
          <button
            key={c.label}
            onClick={() => generateStory(c)}
            className="bg-white/10 hover:bg-white/20 border border-white/20 text-white px-5 py-2.5 rounded-xl font-bold text-sm transition hover:-translate-y-0.5"
          >
            {c.label}
          </button>
        ))}
      </div>

      <canvas ref={canvasRef} className="hidden" />

      <p className="text-blue-300 text-xs mt-4">
        * ستُحمَّل الصورة مباشرة إلى جهازك بجودة عالية
      </p>
    </section>
  )
}
