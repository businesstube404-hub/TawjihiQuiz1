import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import ShareButtons from "@/components/share-buttons"
import StoryGenerator from "@/components/story-generator"

const DUAS = [
  { title: "دعاء المذاكرة", text: "اللهم إني أسألك فهم النبيين، وحفظ المرسلين، والملائكة المقربين." },
  { title: "دعاء التسهيل", text: "اللهم لا سهل إلا ما جعلته سهلاً، وأنت تجعل الحزن إذا شئت سهلاً." },
  { title: "دعاء النسيان", text: "اللهم يا جامع الناس ليوم لا ريب فيه، اجمع علي ضالتي." },
  { title: "من سورة طه", text: "﴿رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي وَاحْلُلْ عُقْدَةً مِّن لِّسَانِي يَفْقَهُوا قَوْلِي﴾" },
  { title: "للتحصين", text: "قراءة آية الكرسي والمعوذتين لدفع التوتر والقلق وتصفية الذهن." },
]

const TIPS_BEFORE = [
  "النوم المبكر، لا تسهر أبداً ليلة الامتحان لتنشيط الذاكرة.",
  "تجهيز أدوات الامتحان والهوية من الليل لتجنب التوتر الصباحي.",
  "مراجعة العناوين الرئيسية والخرائط الذهنية بدلاً من قراءة التفاصيل.",
  "تناول فطور صحي وخفيف يمدك بالطاقة (مثل التمر).",
  "الابتعاد عن الطلاب المتوترين أمام قاعة الامتحان.",
]

const TIPS_DURING = [
  "قراءة دعاء التسهيل قبل استلام الورقة وأخذ نفس عميق.",
  "البدء بالأسئلة السهلة لرفع المعنويات وكسب الوقت.",
  "قراءة السؤال بتركيز كامل للآخر، ففهم السؤال نصف الإجابة.",
  "لا تتوقف طويلاً عند السؤال الصعب، اتركه للنهاية لتعود له لاحقاً.",
  "تظليل الإجابات على ورقة الماسح الضوئي بحذر وبشكل مباشر.",
]

const TIPS_AFTER = [
  "القاعدة الذهبية: لا تراجع إجاباتك مع زملائك أو معلميك بعد الخروج من القاعة أبداً!",
  "سلم أمرك لله، فما كتبه الله لك هو الخير.",
  "خذ قسطاً جيداً من الراحة والنوم قبل البدء بدراسة المادة الجديدة.",
  "ابدأ صفحة جديدة مع المادة القادمة بتركيز وعزيمة أقوى.",
]

export default function TipsPage() {
  const pageUrl = "https://toquiz.online/tips"
  const shareText = "نصائح وأدعية رائعة للطلاب من منصة ToQuiz! جربوها الآن 🤲"

  return (
    <>
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 py-8 flex flex-col gap-8">
        <div>
          <h1 className="text-2xl font-black text-[#0b3b6f] mb-1 border-r-4 border-[#3B6E47] pr-3">
            نصائح وأدعية للنجاح
          </h1>
          <p className="text-sm text-gray-500">استعن بالله ثم بهذه النصائح الذهبية</p>
        </div>

        {/* Duas */}
        <section className="bg-white rounded-2xl shadow p-6 border-t-4 border-[#0b3b6f]">
          <h2 className="font-black text-[#3B6E47] text-lg mb-4 flex items-center gap-2">
            🕌 آيات وأدعية مباركة
          </h2>
          <div className="flex flex-col gap-4">
            {DUAS.map(d => (
              <div key={d.title} className="bg-[#f4f7f6] rounded-xl p-4">
                <div className="font-black text-[#0b3b6f] text-sm mb-1">{d.title}</div>
                <p className="text-sm leading-relaxed text-gray-700">{d.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Tips grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <section className="bg-white rounded-2xl shadow p-6 border-t-4 border-yellow-400">
            <h2 className="font-black text-[#3B6E47] text-lg mb-4 flex items-center gap-2">☀️ قبل الامتحان</h2>
            <ul className="flex flex-col gap-3">
              {TIPS_BEFORE.map((t, i) => (
                <li key={i} className="flex gap-2 text-sm text-gray-700 leading-relaxed">
                  <span className="text-[#3B6E47] font-black mt-0.5">•</span> {t}
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-white rounded-2xl shadow p-6 border-t-4 border-blue-400">
            <h2 className="font-black text-[#3B6E47] text-lg mb-4 flex items-center gap-2">✏️ أثناء الامتحان</h2>
            <ul className="flex flex-col gap-3">
              {TIPS_DURING.map((t, i) => (
                <li key={i} className="flex gap-2 text-sm text-gray-700 leading-relaxed">
                  <span className="text-[#3B6E47] font-black mt-0.5">•</span> {t}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="bg-white rounded-2xl shadow p-6 border-t-4 border-purple-400 col-span-full">
          <h2 className="font-black text-[#3B6E47] text-lg mb-4 flex items-center gap-2">🌙 بعد الامتحان</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {TIPS_AFTER.map((t, i) => (
              <li key={i} className="flex gap-2 text-sm text-gray-700 leading-relaxed bg-[#f4f7f6] rounded-xl p-3">
                <span className="text-[#3B6E47] font-black mt-0.5">•</span> {t}
              </li>
            ))}
          </ul>
        </section>

        {/* Share section */}
        <section className="bg-white rounded-2xl shadow p-6">
          <h2 className="font-black text-[#0b3b6f] text-lg mb-4 text-center">شارك الفائدة</h2>
          <ShareButtons url={pageUrl} text={shareText} />
        </section>

        {/* Story generator */}
        <StoryGenerator />
      </main>
      <Footer />
    </>
  )
}
