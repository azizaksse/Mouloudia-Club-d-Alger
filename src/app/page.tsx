import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { getLatestNews } from "@/lib/news";

const navigationSections = [
  { id: "hero", label: "الرئيسية" },
  { id: "match-center", label: "مركز المباراة" },
  { id: "club-dna", label: "هوية العميد" },
  { id: "academy", label: "أكاديمية النادي" },
  { id: "news", label: "آخر الأخبار" },
  { id: "membership", label: "العضوية" },
];

const heroHighlights = [
  {
    badge: "روح العميد",
    title: "منذ 1921",
    copy: "من القصبة إلى ملعب 5 جويلية، المولودية تحفر اسم العاصمة بالأخضر والأحمر في كل الملاعب.",
  },
  {
    badge: "الجماهير",
    title: "الشعب الأخضر",
    copy: "كورفا نور تهتف بالدارجة وتحول كل مباراة إلى عرس جزائري.",
  },
  {
    badge: "المستقبل",
    title: "أكاديمية الهضبة",
    copy: "علوم أداء وتقنيات جزائرية تصنع جيلاً جديداً من اللاعبين واللاعبات.",
  },
];

const nextFixture = {
  competition: "الرابطة المحترفة الأولى موبيليس · الجولة الثامنة",
  opponent: "اتحاد الجزائر",
  date: "السبت 26 أكتوبر 2025 · 18:45",
  venue: "ملعب 5 جويلية 1962",
  ticketsUrl: "https://digiticket.dz/en",
  broadcast: "القناة السادسة · منصة 365Scores",
  liveCenter: "https://www.365scores.com/ar/team/football/mc-alger-1003",
};

const matchInsights = [
  {
    label: "جاهزية التشكيلة",
    value: "92%",
    detail: "عودة بن حمودة وبن عياد تمنح الخط الأمامي حلولاً إضافية قبل الديربي.",
  },
  {
    label: "آخر خمس مباريات",
    value: "3 انتصارات · تعادل · هزيمة",
    detail: "متوسط تهديف 2.1 مع ضغط أعلى واستحواذ أفضل في الثلث الأخير.",
  },
  {
    label: "لاعب للمتابعة",
    value: "زكريا دراوي",
    detail: "القائد ينظم اللعب بالتمريرات القطرية ويغطي المساحات بين الخطوط طوال 90 دقيقة.",
  },
];

const experienceHighlights = [
  {
    title: "رحلة وصول ذكية",
    description:
      "إشعارات حركة المرور، مداخل رقمية، وتجربة دخول بلا ورق في أقل من خمس دقائق.",
  },
  {
    title: "منصة الجماهير",
    description:
      "قصص تفاعلية بالدارجة، بث مباشر من المدرجات، وأرشيف تيفوهات متاح للتنزيل.",
  },
  {
    title: "متجر رقمي متجدد",
    description:
      "إصدارات مستوحاة من لقب 1976 وأطقم تدريب حديثة للشحن داخل وخارج الوطن.",
  },
];

const timelineMilestones = [
  {
    year: "1921",
    title: "ميلاد العميد",
    detail: "المولودية تولد من قلب القصبة وترفع الراية الوطنية في ملاعب الجزائر.",
  },
  {
    year: "1976",
    title: "تاج إفريقيا",
    detail: "أول لقب قاري لنادٍ جزائري يؤكد زعامة العميد على الساحة القارية.",
  },
  {
    year: "2025",
    title: "قفزة رقمية",
    detail:
      "منصة عربية موحدة تربط الأخبار والتذاكر والمحتوى الرقمي لجماهير المولودية حول العالم.",
  },
];

const digitalTouchpoints = [
  {
    name: "مركز الإحصائيات الحية",
    info: "تكامل مع 365Scores لعرض الخرائط الحرارية وتقييم اللاعبين لحظة بلحظة.",
  },
  {
    name: "تطبيق العميد",
    info: "تنبيهات عربية، تقويم شخصي للمباريات، ونظام مكافآت مرتبط بالمدرجات.",
  },
  {
    name: "مختبر المحتوى",
    info: "بودكاست، فيديو 360°، وأرشيف صور عالية الجودة يوثق ذاكرة النادي.",
  },
];

const clubPillars = [
  {
    title: "الجذور",
    description: "القصبة، الشهداء، والأعلام التي جعلت المولودية رمزاً للجزائر.",
  },
  {
    title: "الحاضر",
    description: "طموح المنافسة محلياً وقارياً بدعم جماهير لا تهدأ.",
  },
  {
    title: "المستقبل",
    description: "رؤية 2030 تبني جيل الأكاديمية وتطور البنية الرقمية للنادي.",
  },
];

const academyTracks = [
  {
    name: "مسار U12-U15",
    focus:
      "أساسيات المهارة الفردية، التربية البدنية، وغرس روح المولودية في أصغر الفئات.",
  },
  {
    name: "مسار U17-U21",
    focus:
      "عمل تكتيكي متقدم وتحضير بدني يؤهل اللاعبين للمستوى الاحترافي.",
  },
  {
    name: "برنامج الفتيات",
    focus:
      "تكوين احترافي للفريق النسوي مع متابعة دراسية ونفسية متكاملة.",
  },
];

const academyServices = [
  "اختبارات شهرية يشرف عليها طاقم فني معتمد من الاتحاد الجزائري.",
  "دروس دعم ومتابعة دراسية لضمان توازن المدرسة والتدريب.",
  "مختبر تحليل أداء مزود بأحدث أجهزة القياس والبيانات.",
  "برنامج تغذية ومرافقة نفسية بالشراكة مع أخصائيين معتمدين.",
];

const membershipBenefits = [
  "أولوية حصرية لحجز التذاكر قبل طرحها.",
  "لقاءات خاصة مع نجوم وأساطير المولودية.",
  "خصومات تصل إلى 20% على متجر النادي الرسمي.",
  "نشرات رقمية أسبوعية وتقارير داخلية عن الفريق الأول.",
];

const footerLinks = [
  {
    title: "المولودية",
    items: [
      { label: "الموقع الرسمي", href: "https://mca.dz" },
      { label: "يوتيوب", href: "https://www.youtube.com/@MCA_Officiel" },
      { label: "فيسبوك", href: "https://www.facebook.com/MCAofficiel" },
      { label: "إنستغرام", href: "https://www.instagram.com/mcaofficiel" },
    ],
  },
  {
    title: "روابط سريعة",
    items: [
      { label: "مركز المباراة", href: "#match-center" },
      { label: "أكاديمية العميد", href: "#academy" },
      { label: "آخر الأخبار", href: "#news" },
      { label: "العضوية الرقمية", href: "#membership" },
    ],
  },
  {
    title: "تواصل معنا",
    items: [
      { label: "ticketing@mouloudia1921.com", href: "mailto:ticketing@mouloudia1921.com" },
      { label: "media@mouloudia1921.com", href: "mailto:media@mouloudia1921.com" },
      { label: "مقر النادي بالمدنية", href: "https://maps.app.goo.gl/2jnMCAHydra" },
    ],
  },
];
const NEWS_IMAGE_FALLBACK = "/logo-circle.jpg";

export const revalidate = 3600;

export default async function Home() {
  const news = await getLatestNews(6);
  const newsFeed = news.length ? news : placeholderNews;

  return (
    <main className="space-y-16 text-foreground">
      <Script src="https://platform.twitter.com/widgets.js" strategy="lazyOnload" />
      <nav className="flex flex-wrap items-center justify-between gap-4 rounded-[var(--radius-lg)] border border-white/10 bg-black/25 px-6 py-4 text-sm text-white/70 shadow-[0_20px_60px_rgba(4,35,23,0.35)] backdrop-blur-xl">
        <Link
          href="#hero"
          className="flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-3 py-2 transition-transform hover:-translate-y-0.5"
        >
          <span className="relative inline-flex h-14 w-14 items-center justify-center overflow-hidden rounded-full border border-white/30 bg-black/40 p-[6px] shadow-[0_10px_28px_rgba(94,242,177,0.35)]">
            <Image
              src="/logo-circle.jpg"
              alt="شعار مولودية الجزائر"
              fill
              priority
              className="rounded-full object-cover"
              sizes="56px"
            />
          </span>
        </Link>
        <div className="flex flex-wrap justify-end gap-3">
          {navigationSections.map((section) => (
            <Link
              key={section.id}
              href={`#${section.id}`}
              className="rounded-full border border-white/15 px-4 py-2 text-xs font-semibold tracking-[0.28em] text-white/80 transition-all duration-200 hover:border-[var(--color-card-border)] hover:text-[var(--mca-green-light)]"
            >
              {section.label}
            </Link>
          ))}
        </div>
      </nav>

      <section
        id="hero"
        className="scroll-section relative overflow-hidden rounded-[var(--radius-xl)] border border-card-border bg-surface-elevated bg-cover bg-center bg-no-repeat px-6 py-12 shadow-[0_45px_140px_rgba(4,35,23,0.45)] sm:px-10 sm:py-14 lg:px-16"
        style={{
          backgroundImage:
            "linear-gradient(rgba(4, 25, 17, 0.82), rgba(4, 25, 17, 0.88)), url('/hero-background.jpg')",
        }}
      >
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-[-25%] h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-[rgba(94,242,177,0.18)] blur-[140px]" />
          <div className="absolute right-[-15%] top-1/3 h-[360px] w-[360px] rounded-full bg-[rgba(255,90,110,0.18)] blur-[140px]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.12),_transparent_60%)]" />
        </div>

        <div className="relative grid gap-10 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="space-y-8 text-right">
            <span className="motion-safe:animate-fade-up inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-[0.6em] text-[var(--mca-green-light)]">
              البيت الرقمي للعميد
            </span>
            <h1 className="motion-safe:animate-fade-up text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-6xl">
              مولودية الجزائر 1921 — تجربة عربية حديثة تجمع الأخبار، النتائج المباشرة، والتذاكر.
            </h1>
            <p className="motion-safe:animate-slide-in text-base text-white/75 sm:text-lg lg:text-xl">
              نروي قصة العميد بصوت الجماهير، نلخص المباريات بلهجتنا، ونفتح بوابة دائمة للتفاعل مع الشعب
              الأخضر أينما كان.
            </p>
            <div className="flex flex-wrap justify-end gap-3 sm:gap-4">
              <Link
                href={nextFixture.ticketsUrl}
                className="inline-flex items-center gap-3 rounded-full bg-[var(--mca-red)] px-6 py-3 text-xs font-semibold sm:px-7 sm:text-sm tracking-[0.3em] text-white shadow-[0_22px_50px_rgba(255,90,110,0.45)] transition-transform duration-200 hover:-translate-y-1 hover:bg-[#ff4060]"
                target="_blank"
                rel="noopener noreferrer"
              >
                احجز تذكرتك الآن
                <span className="inline-block h-2 w-2 rounded-full bg-white" />
              </Link>

            </div>
            <div className="grid gap-6 rounded-[var(--radius-lg)] border border-white/12 bg-black/20 p-6 backdrop-blur-xl sm:grid-cols-3">
              {heroHighlights.map((highlight, index) => (
                <div
                  key={highlight.title}
                  className="space-y-3 motion-safe:animate-fade-up"
                  style={{ animationDelay: `${0.2 * index}s` }}
                >
                  <p className="text-[11px] font-semibold tracking-[0.45em] text-[var(--mca-green-light)]">
                    {highlight.badge}
                  </p>
                  <h3 className="text-xl font-semibold text-white">{highlight.title}</h3>
                  <p className="text-sm leading-relaxed text-white/70">{highlight.copy}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative flex items-center justify-center">
            <div className="absolute h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(94,242,177,0.25),transparent_70%)] blur-[70px]" />
            <div className="group relative flex h-[360px] w-[360px] items-center justify-center rounded-full border border-white/8 bg-white/5 backdrop-blur-3xl sm:h-[380px] sm:w-[380px]">
              <div className="absolute inset-[8%] rounded-full border border-white/10 bg-gradient-to-br from-white/10 via-transparent to-white/5 blur-[26px]" />
              <div className="relative z-20 flex h-[260px] w-[260px] items-center justify-center rounded-full border border-white/15 bg-black/30 p-3 shadow-[0_30px_70px_rgba(94,242,177,0.45)]">
                <div className="absolute inset-0 rounded-full border border-[var(--mca-green-light)]/40" />
                <div className="relative h-full w-full overflow-hidden rounded-full border border-white/15">
                  <Image
                    src="/logo-circle.jpg"
                    alt="الشعار الحديث لمولودية الجزائر"
                    fill
                    priority
                    className="rounded-full object-cover"
                    sizes="300px"
                  />
                </div>
              </div>
</div>
          </div>
        </div>
      </section>

      <section
        id="match-center"
        className="scroll-section grid gap-10 rounded-[var(--radius-xl)] border border-white/8 bg-black/20 p-10 shadow-[0_35px_110px_rgba(4,35,23,0.35)] backdrop-blur-2xl lg:grid-cols-[0.95fr_1.05fr]"
      >
        <div
          className="space-y-6 rounded-[var(--radius-lg)] border border-white/8 bg-gradient-to-br from-[#0f2d20]/70 via-[#0c231a]/60 to-[#081711]/70 p-8 text-right shadow-[0_20px_60px_rgba(0,0,0,0.35)] motion-safe:animate-fade-up"
          style={{ animationDelay: "0.15s" }}
        >
          <span className="text-xs font-semibold tracking-[0.55em] text-[var(--mca-gold)]">
            المباراة القادمة
          </span>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            الديربي العاصمي: المولودية × {nextFixture.opponent}
          </h2>
          <p className="text-base leading-relaxed text-white/75">
            ليلة جماهيرية بكامل السعة مع بث مباشر وتحليلات لحظية. تابع التفاصيل عبر 365Scores أو احجز مقعدك
            الرقمي مباشرة.
          </p>
          <div className="space-y-5 text-sm text-white/75">
            <div className="flex items-center justify-between gap-4 rounded-[20px] border border-white/10 bg-white/5 px-5 py-4">
              <span className="text-white/60">المسابقة</span>
              <span className="font-semibold text-white">{nextFixture.competition}</span>
            </div>
            <div className="flex items-center justify-between gap-4 rounded-[20px] border border-white/10 bg-white/5 px-5 py-4">
              <span className="text-white/60">التاريخ والتوقيت</span>
              <span className="font-semibold text-white">{nextFixture.date}</span>
            </div>
            <div className="flex items-center justify-between gap-4 rounded-[20px] border border-white/10 bg-white/5 px-5 py-4">
              <span className="text-white/60">المكان</span>
              <span className="font-semibold text-white">{nextFixture.venue}</span>
            </div>
          </div>
          <div className="flex flex-wrap justify-end gap-3">
            <Link
              href={nextFixture.ticketsUrl}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--mca-green)] px-6 py-3 text-xs font-semibold sm:px-7 sm:text-sm tracking-[0.35em] text-[#052616] shadow-[0_22px_45px_rgba(15,157,104,0.45)] transition-transform hover:-translate-y-1"
              target="_blank"
              rel="noopener noreferrer"
            >
              شراء التذاكر
            </Link>
            <Link
              href={nextFixture.liveCenter}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-xs font-semibold sm:px-7 sm:text-sm tracking-[0.3em] text-white/70 transition-colors hover:border-[var(--mca-green-light)] hover:text-[var(--mca-green-light)]"
              target="_blank"
              rel="noopener noreferrer"
            >
              مركز النتائج المباشر
            </Link>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-xs font-semibold sm:px-7 sm:text-sm tracking-[0.3em] text-white/70">
              البث: {nextFixture.broadcast}
            </span>
          </div>
        </div>

        <div className="space-y-6 motion-safe:animate-slide-in" style={{ animationDelay: "0.25s" }}>
          <div className="rounded-[var(--radius-lg)] border border-white/8 bg-white/5 p-8 text-right backdrop-blur-xl">
            <span className="text-xs font-semibold tracking-[0.55em] text-[var(--mca-gold)]">
              مؤشرات 365Scores
            </span>
            <div className="mt-6 grid gap-5 sm:grid-cols-3">
              {matchInsights.map((insight, index) => (
                <div
                  key={insight.label}
                  className="space-y-2 rounded-[24px] border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-5 motion-safe:animate-fade-up"
                  style={{ animationDelay: `${0.2 * index}s` }}
                >
                  <p className="text-[11px] font-semibold tracking-[0.45em] text-white/60">
                    {insight.label}
                  </p>
                  <p className="text-2xl font-semibold text-white">{insight.value}</p>
                  <p className="text-sm text-white/65">{insight.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[var(--radius-lg)] border border-white/8 bg-black/30 p-8 text-right backdrop-blur-xl">
            <span className="text-xs font-semibold tracking-[0.55ام] text-[var(--mca-gold)]">
              تجربة يوم المباراة
            </span>
            <ul className="mt-6 space-y-4 text-sm text-white/70">
              {experienceHighlights.map((experience, index) => (
                <li
                  key={experience.title}
                  className="rounded-[20px] border border-white/10 bg-white/5 p-5 motion-safe:animate-slide-in"
                  style={{ animationDelay: `${0.25 + index * 0.15}s` }}
                >
                  <h3 className="text-lg font-semibold text-white">{experience.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{experience.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section
        id="club-dna"
        className="scroll-section rounded-[var(--radius-xl)] border border-white/10 bg-gradient-to-br from-[#142f23]/80 via-[#0d2017]/75 to-[#08140e]/85 p-10 shadow-[0_30px_110px_rgba(3,25,18,0.4)] backdrop-blur-2xl"
      >
        <div className="flex flex-col gap-10 lg:flex-row-reverse lg:items-start">
          <div className="w-full space-y-6 text-right lg:w-1/2">
            <div className="flex justify-end motion-safe:animate-fade-up" style={{ animationDelay: "0.12s" }}>
              <div className="relative flex items-center justify-center">
                <div className="absolute h-[220px] w-[220px] rounded-full bg-[radial-gradient(circle,rgba(255,90,110,0.22),transparent_70%)] blur-[45px]" />
                <div className="relative flex h-[200px] w-[200px] items-center justify-center rounded-full border border-white/10 bg-black/25 p-2 shadow-[0_20px_60px_rgba(4,26,17,0.45)]">
                  <div className="absolute inset-1 rounded-full border border-[var(--mca-gold)]/50 blur-[18px]" />
                  <div className="relative h-full w-full overflow-hidden rounded-full border border-white/12 bg-white/10 p-2">
                    <div className="relative h-full w-full overflow-hidden rounded-full bg-black/40">
                      <Image
                        src="/logo-circle.jpg"
                        alt="شعار مولودية الجزائر التاريخي"
                        width={160}
                        height={160}
                        className="h-full w-full rounded-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <span className="motion-safe:animate-fade-up text-xs font-semibold tracking-[0.55em] text-[var(--mca-gold)]">
              الهوية والذاكرة
            </span>
            <h2 className="motion-safe:animate-fade-up text-3xl font-semibold text-white sm:text-4xl">
              إرث العميد مكتوب بالعربية ويُصاغ بأيدي الجماهير.
            </h2>
            <p className="motion-safe:animate-slide-in text-base leading-relaxed text-white/75">
              نُحدث الأرشيف بتقنيات حديثة، نفتح مساحة للجماهير لكتابة ذكرياتهم، ونصمم جولات افتراضية لأبرز لحظات
              النادي منذ 1921 حتى اليوم.
            </p>
            <div className="grid gap-4 text-right sm:grid-cols-3">
              {clubPillars.map((pillar, index) => (
                <div
                  key={pillar.title}
                  className="rounded-[22px] border border-white/10 bg-white/5 p-5 motion-safe:animate-fade-up"
                  style={{ animationDelay: `${0.15 * index}s` }}
                >
                  <h3 className="text-lg font-semibold text-white">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{pillar.description}</p>
                </div>
              ))}
            </div>
            <div className="space-y-4">
              {digitalTouchpoints.map((touchpoint, index) => (
                <div
                  key={touchpoint.name}
                  className="rounded-[22px] border border-white/10 bg-white/5 p-5 motion-safe:animate-slide-in"
                  style={{ animationDelay: `${0.25 + index * 0.15}s` }}
                >
                  <h3 className="text-lg font-semibold text-white">{touchpoint.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{touchpoint.info}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="w-full space-y-4 lg:w-1/2">
            {timelineMilestones.map((milestone, index) => (
              <div
                key={milestone.year}
                className="relative overflow-hidden rounded-[var(--radius-lg)] border border-white/10 bg-white/5 p-6 transition-transform duration-200 hover:-translate-y-1 hover:border-[var(--mca-green-light)]/60 motion-safe:animate-fade-up"
                style={{ animationDelay: `${0.2 * index}s` }}
              >
                <div className="absolute inset-y-0 right-0 w-[3px] bg-gradient-to-b from-[var(--mca-green-light)] via-[var(--mca-red)] to-[var(--mca-gold)] opacity-70" />
                <div className="text-right">
                  <p className="text-xs font-semibold tracking-[0.6em] text-white/50">{milestone.year}</p>
                  <h3 className="mt-3 text-2xl font-semibold text-white">{milestone.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{milestone.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="academy"
        className="scroll-section rounded-[var(--radius-xl)] border border-white/10 bg-gradient-to-br from-[#061911]/85 via-[#09231a]/80 to-[#04120c]/90 p-10 text-right shadow-[0_32px_110px_rgba(4,28,19,0.42)] backdrop-blur-2xl"
      >
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
          <div
            className="w-full space-y-6 text-right lg:w-1/2 motion-safe:animate-fade-up"
            style={{ animationDelay: "0.15s" }}
          >
            <span className="text-xs font-semibold tracking-[0.55em] text-[var(--mca-gold)]">
              أكاديمية الهضبة
            </span>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              مسارات تكوين حديثة توازن بين الهوية والابتكار.
            </h2>
            <p className="text-base leading-relaxed text-white/75">
              نواكب طموحات المواهب الجزائرية بتقنيات تحليل متقدمة، متابعة أكاديمية، وشراكات مع خبراء وطنيين
              ودوليين لضمان انتقال سلس نحو الاحتراف.
            </p>
            <div className="grid gap-4 sm:grid-cols-3">
              {academyTracks.map((track, index) => (
                <div
                  key={track.name}
                  className="space-y-2 rounded-[22px] border border-white/12 bg-white/5 p-5 shadow-[0_18px_45px_rgba(9,35,23,0.35)] motion-safe:animate-fade-up"
                  style={{ animationDelay: `${0.2 * index}s` }}
                >
                  <h3 className="text-lg font-semibold text-white">{track.name}</h3>
                  <p className="text-sm leading-relaxed text-white/70">{track.focus}</p>
                </div>
              ))}
            </div>
          </div>

          <div
            className="w-full space-y-6 text-right lg:w-1/2 motion-safe:animate-slide-in"
            style={{ animationDelay: "0.25s" }}
          >
            <div className="rounded-[var(--radius-lg)] border border-white/10 bg-black/25 p-6 backdrop-blur-xl">
              <h3 className="text-xl font-semibold text-white">خدمات الأكاديمية الرقمية</h3>
              <ul className="mt-4 space-y-3 text-sm text-white/70">
                {academyServices.map((service, index) => (
                  <li
                    key={service}
                    className="flex items-center justify-between gap-3 rounded-[18px] border border-white/10 bg-white/5 px-4 py-3 motion-safe:animate-slide-in"
                    style={{ animationDelay: `${0.3 + index * 0.12}s` }}
                  >
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--mca-green-light)]/20 text-[11px] font-semibold text-[var(--mca-green-light)]">
                      {index + 1}
                    </span>
                    <span className="flex-1 text-right text-white/75">{service}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col items-end gap-4 rounded-[var(--radius-lg)] border border-white/10 bg-white/5 p-6 text-white/80 shadow-[0_25px_60px_rgba(9,35,23,0.35)]">
              <p className="text-sm leading-relaxed">
                التسجيل مفتوح للجيل القادم من المواهب. يمكن للمدربين وشركاء الأحياء ربط أكاديمياتهم بمنصة العميد
                ومتابعة أداء اللاعبين مباشرة.
              </p>
              <Link
                href="https://mca.dz/academy"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--mca-green)] px-6 py-3 text-xs font-semibold sm:px-7 sm:text-sm tracking-[0.35em] text-[#052616] shadow-[0_20px_45px_rgba(15,157,104,0.45)] transition-transform hover:-translate-y-1"
                target="_blank"
                rel="noopener noreferrer"
              >
                حجز جلسة تجريبية
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        id="news"
        className="scroll-section rounded-[var(--radius-xl)] border border-white/10 bg-black/25 p-10 shadow-[0_35px_120px_rgba(4,35,23,0.4)] backdrop-blur-2xl"
      >
        <div
          className="flex flex-col gap-4 text-right motion-safe:animate-fade-up"
          style={{ animationDelay: "0.12s" }}
        >
          <span className="text-xs font-semibold tracking-[0.55em] text-[var(--mca-gold)]">
            أحدث الأخبار
          </span>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            تغطية محدثة من lfp.dz و365Scores لكل ما يخص مولودية الجزائر.
          </h2>
          <p className="text-base text-white/70">
            تابع كل المستجدات الموثوقة بالعربية والدارجة: النتائج، الانتقالات، وقصص العميد من مصادر رسمية.
          </p>
          <Link
            href="https://news.google.com/search?q=site:lfp.dz+???????&hl=ar&gl=DZ&ceid=DZ:ar"
            className="motion-safe:animate-slide-in inline-flex w-fit items-center gap-2 rounded-full border border-white/25 px-6 py-2 text-xs font-semibold tracking-[0.35em] text-white/70 transition-colors hover:border-[var(--mca-green-light)] hover:text-[var(--mca-green-light)]"
            target="_blank"
            rel="noopener noreferrer"
            style={{ animationDelay: "0.25s" }}
          >
            تصفح المزيد من الأخبار
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {newsFeed.map((article, index) => {
            const imageSrc = article.imageUrl ?? NEWS_IMAGE_FALLBACK;
            const isFeatured = index === 0;

            if (isFeatured) {
              return (
                <Link
                  key={article.link}
                  href={article.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex min-h-[320px] flex-col justify-end overflow-hidden rounded-[var(--radius-xl)] border border-white/12 bg-black/30 shadow-[0_35px_120px_rgba(3,25,18,0.45)] transition-transform duration-300 hover:-translate-y-1 hover:border-[var(--mca-green-light)]/60 hover:shadow-[0_40px_140px_rgba(15,157,104,0.45)] sm:col-span-2 lg:col-span-3"
                >
                  <div className="absolute inset-0">
                    <Image
                      src={imageSrc}
                      alt={article.title}
                      fill
                      priority
                      sizes="(min-width: 1024px) 900px, 100vw"
                      className="object-cover opacity-80 transition-transform duration-500 group-hover:scale-[1.05]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                  </div>
                  <div className="relative z-10 flex flex-col gap-4 p-8 text-right sm:p-12">
                    <span className="inline-flex items-center justify-end gap-2 self-end rounded-full border border-white/20 bg-black/30 px-4 py-1 text-[11px] font-semibold tracking-[0.45em] text-white/75">
                      {article.source.replace("https://", "").replace("http://", "")}
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--mca-gold)] shadow-[0_0_12px_rgba(252,215,127,0.65)]" />
                    </span>
                    <h3 className="text-2xl font-semibold leading-tight text-white sm:text-3xl">
                      {article.title}
                    </h3>
                    {article.summary ? (
                      <p className="max-w-3xl text-sm leading-relaxed text-white/80 sm:text-base">
                        {truncate(article.summary, 200)}
                      </p>
                    ) : null}
                    <div className="flex flex-wrap items-center justify-end gap-3 text-xs tracking-[0.45em] text-white/55">
                      <span>{formatArticleDate(article.isoDate)}</span>
                      <span className="h-1 w-1 rounded-full bg-white/35" />
                      <span>العميد - تغطية رقمية</span>
                    </div>
                  </div>
                </Link>
              );
            }

            return (
              <Link
                key={`${article.link}-${index}`}
                href={article.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-[#081a12]/70 via-[#0d271a]/70 to-[#04130c]/70 p-1 text-right shadow-[0_20px_70px_rgba(4,35,23,0.35)] transition-all duration-200 hover:-translate-y-1 hover:border-[var(--mca-green-light)]/70 hover:shadow-[0_28px_90px_rgba(15,157,104,0.35)]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] border border-white/10 bg-black/30">
                  <Image
                    src={imageSrc}
                    alt={article.title}
                    fill
                    sizes="(min-width: 1280px) 360px, (min-width: 768px) 45vw, 90vw"
                    loading="lazy"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/80 to-transparent" />
                </div>
                <div className="flex flex-1 flex-col justify-between gap-4 rounded-[26px] bg-black/25 p-6">
                  <div className="space-y-3">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold tracking-[0.45em] text-white/70">
                      {article.source.replace("https://", "").replace("http://", "")}
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--mca-green-light)]" />
                    </span>
                    <h3 className="text-lg font-semibold leading-relaxed text-white transition-colors group-hover:text-[var(--mca-green-light)]">
                      {article.title}
                    </h3>
                    {article.summary ? (
                      <p className="text-sm leading-6 text-white/65">{truncate(article.summary, 140)}</p>
                    ) : null}
                  </div>
                  <div className="flex items-center justify-between text-xs tracking-[0.45em] text-white/45">
                    <span>{formatArticleDate(article.isoDate)}</span>
                    <span className="inline-flex items-center gap-1 text-[0.65rem] text-white/40 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-white/70">
                      قراءة كاملة
                      <span className="inline-block h-1.5 w-1.5 rotate-45 border-r border-t border-current" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
      <section
        id="media"
        className="scroll-section rounded-[var(--radius-xl)] border border-white/10 bg-black/20 p-10 text-right shadow-[0_32px_110px_rgba(4,28,19,0.42)] backdrop-blur-2xl"
      >
        <div className="flex flex-col gap-4">
          <span className="text-xs font-semibold tracking-[0.55em] text-[var(--mca-gold)]">
            جاليري الجماهير
          </span>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            أحدث صور وتحديثات من حساب TheDean1921 على منصة X
          </h2>
          <p className="text-base text-white/70">
            نعرض لك تلقائياً آخر المنشورات والصور التي يشاركها الحساب الرسمي للجماهير على X. تابع القصص اليومية
            للمولودية مباشرة من المصدر.
          </p>
        </div>
        <div className="mt-6 rounded-[var(--radius-lg)] border border-white/10 bg-white/5 p-4 text-right">
          <a
            className="twitter-timeline"
            data-theme="dark"
            data-chrome="transparent nofooter"
            data-lang="ar"
            data-dnt="true"
            href="https://twitter.com/THEDEAN1921"
          >
            تغطية مباشرة من THEDEAN1921
          </a>
        </div>
      </section>

      <section
        id="membership"
        className="scroll-section rounded-[var(--radius-xl)] border border-white/10 bg-gradient-to-r from-[var(--mca-green-dark)]/90 via-[var(--mca-green)]/85 to-[#0a2618]/90 p-10 text-right shadow-[0_35px_120px_rgba(4,35,23,0.45)] backdrop-blur-2xl"
      >
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-4">
            <span className="motion-safe:animate-fade-up text-xs font-semibold tracking-[0.55em] text-white/70">
              عضوية الشعب الأخضر
            </span>
            <h2 className="motion-safe:animate-fade-up text-3xl font-semibold text-white sm:text-4xl">
              انضم إلى الدائرة العالمية لعشاق المولودية.
            </h2>
            <p className="motion-safe:animate-slide-in text-base text-white/75">
              بطاقة رقمية تربطك بالعميد أينما كنت، تمكنك من التصويت، حضور اللقاءات الحصرية، والحصول على محتوى
              مترجم بالعربية.
            </p>
            <ul className="grid gap-3 text-sm text-white/75 sm:grid-cols-2">
              {membershipBenefits.map((benefit, index) => (
                <li
                  key={benefit}
                  className="flex items-center gap-3 motion-safe:animate-fade-up"
                  style={{ animationDelay: `${0.2 * index}s` }}
                >
                  <span className="h-2 w-2 rounded-full bg-[var(--mca-gold)] shadow-[0_0_12px_rgba(252,215,127,0.65)]" />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col items-end gap-4 motion-safe:animate-slide-in" style={{ animationDelay: "0.25s" }}>
            <Link
              href="https://members.mouloudia1921.com"
              className="inline-flex items-center gap-3 rounded-full bg-[var(--mca-gold)] px-8 py-3 text-sm font-semibold tracking-[0.35em] text-[#052616] shadow-[0_28px_55px_rgba(252,215,127,0.5)] transition-transform duration-200 hover:-translate-y-1"
              target="_blank"
              rel="noopener noreferrer"
            >
              فعّل عضويتك اليوم
            </Link>
            <p className="text-xs tracking-[0.45em] text-white/65">صوتك بالعربية يرسم مستقبل العميد.</p>
          </div>
        </div>
      </section>

      <footer className="scroll-section rounded-[var(--radius-xl)] border border-white/10 bg-black/15 p-10 text-right text-white/75 shadow-[0_28px_110px_rgba(3,25,18,0.4)] backdrop-blur-2xl">
        <div className="grid gap-8 lg:grid-cols-4">
          <div className="space-y-4 motion-safe:animate-fade-up" style={{ animationDelay: "0.1s" }}>
            <h3 className="text-xl font-semibold text-white">مولودية الجزائر · البيت الرقمي</h3>
            <p className="text-sm leading-relaxed">
              منصة عربية حديثة تجمع أخبار النادي، الأرشيف، وتجربة يوم المباراة في قصة واحدة لكل محبي العميد حول
              العالم.
            </p>
            <Link
              href="#hero"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold tracking-[0.3em] text-white/70 transition-colors hover:border-[var(--mca-green-light)] hover:text-[var(--mca-green-light)] motion-safe:animate-slide-in"
              style={{ animationDelay: "0.22s" }}
            >
              العودة للأعلى
            </Link>
          </div>
          {footerLinks.map((column, columnIndex) => (
            <div
              key={column.title}
              className="space-y-4 motion-safe:animate-fade-up"
              style={{ animationDelay: `${0.18 * (columnIndex + 1)}s` }}
            >
              <h4 className="text-sm font-semibold tracking-[0.35em] text-[var(--mca-gold)]">
                {column.title}
              </h4>
              <ul className="space-y-3 text-sm">
                {column.items.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="transition-colors duration-200 hover:text-[var(--mca-green-light)]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Mouloudia 1921 — كل الحقوق محفوظة للعميد.</span>
          <span>تصميم عربي بالكامل بإبداع جماهير الشعب الأخضر.</span>
        </div>
      </footer>
    </main>
  );
}

function formatArticleDate(isoDate?: string): string {
  if (!isoDate) {
    return "تاريخ غير متاح";
  }

  try {
    return new Date(isoDate).toLocaleDateString("ar-DZ", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  } catch {
    return "تاريخ غير متاح";
  }
}

function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) {
    return text;
  }
  return `${text.slice(0, maxLength).trimEnd()}…`;
}

const placeholderNews = [
  {
    title: "المولودية تضع اللمسات الأخيرة قبل الديربي في حصة مغلقة",
    link: "https://www.mca.dz/news/derby-prep-arabic",
    summary:
      "الطاقم الفني ركز على الكرات الثابتة والتحولات السريعة مع جلسة تحفيزية قادها القائد قبل مواجهة الاتحاد.",
    source: "mca.dz",
    imageUrl: NEWS_IMAGE_FALLBACK,
    isoDate: "2025-10-18T10:00:00Z",
  },
  {
    title: "أكاديمية الهضبة تطلق منصة تحليل أداء جديدة",
    link: "https://mca.dz/academy",
    summary:
      "برنامج رقمي جديد يسمح للأولياء بمتابعة تطور اللاعبين أسبوعياً مع مؤشرات أداء دقيقة.",
    source: "academy",
    imageUrl: NEWS_IMAGE_FALLBACK,
    isoDate: "2025-10-12T08:30:00Z",
  },
  {
    title: "سيدات العميد يواصلن الهيمنة على البطولة الوطنية",
    link: "https://www.mca.dz/news/women-team-dominance",
    summary:
      "فوز بثلاثية نظيفة يعزز صدارة الفريق النسوي ويؤكد جاهزيته لمراحل الحسم هذا الموسم.",
    source: "club media",
    imageUrl: NEWS_IMAGE_FALLBACK,
    isoDate: "2025-10-05T18:15:00Z",
  },
];







