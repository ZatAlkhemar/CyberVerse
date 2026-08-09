import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Award,
  BookOpen,
  Flag,
  GaugeCircle,
  Radar,
  ShieldCheck,
  Trophy,
  Users,
  ArrowLeft,
} from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/site/SiteChrome";
import { SectionHeading } from "@/components/cyber/ui";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { challenges, courses, faqs, testimonials, totalLessons } from "@/lib/cyber-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CyberVerse — Learn. Practice. Investigate." },
      {
        name: "description",
        content:
          "منصة عربية تفاعلية لتعلم الأمن السيبراني: دروس عملية، اختبارات، تحديات CTF، ومحاكاة تحقيق داخل بيئة SOC تدريبية آمنة.",
      },
      { property: "og:title", content: "CyberVerse — Learn. Practice. Investigate." },
      {
        property: "og:description",
        content: "من التعلم إلى التحقيق في الحوادث: رحلة عملية كاملة في الأمن السيبراني.",
      },
    ],
  }),
  component: Landing,
});

const stats = [
  { icon: Users, value: "12,400+", label: "Learners" },
  { icon: BookOpen, value: `${courses.length}`, label: "Courses" },
  { icon: Flag, value: `${challenges.length}`, label: "Challenges" },
  { icon: Award, value: "3,100+", label: "Certificates" },
];

const features = [
  {
    icon: BookOpen,
    title: "Interactive Learning",
    body: "دروس مدعّمة بالشرح والصور والأوامر داخل Terminal تفاعلي، وليست فيديوهات فقط.",
  },
  {
    icon: Flag,
    title: "Hands-on CTF Challenges",
    body: "تحديات متدرجة في لينكس والشبكات والتشفير والتحليل الجنائي مع نظام تلميحات ذكي.",
  },
  {
    icon: Radar,
    title: "Investigation Simulation",
    body: "سيناريوهات محاكاة داخل شركة وهمية تحلل فيها سجلات وملفات شبكة تدريبية آمنة.",
  },
  {
    icon: GaugeCircle,
    title: "Security Dashboard",
    body: "لوحة تحكم تعرض مستواك ونقاطك وتقدمك في كل مسار برسوم بيانية واضحة.",
  },
  {
    icon: Award,
    title: "Certificates",
    body: "شهادة إتمام لكل مسار تحتوي على معرّف فريد ورمز QR للتحقق.",
  },
  {
    icon: Trophy,
    title: "Leaderboard",
    body: "تنافس أسبوعي وشهري مع بقية المتعلمين بناءً على النقاط والإنجازات.",
  },
];

const journey = [
  "إنشاء حساب",
  "دراسة الدروس",
  "حل Quiz",
  "حل CTF",
  "المشاركة في سيناريو التحقيق",
  "تحليل الأدلة",
  "إصدار التقرير",
  "الحصول على الشهادة",
];

function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      <section className="relative overflow-hidden">
        <div className="cyber-grid absolute inset-0 opacity-70" />
        <div className="absolute -top-40 start-1/2 size-[520px] -translate-x-1/2 rounded-full bg-primary/25 blur-[140px]" />
        <div className="absolute top-40 end-0 size-[380px] rounded-full bg-secondary/20 blur-[130px]" />
        <div className="relative mx-auto max-w-6xl px-4 py-24 text-center sm:py-32">
          <span className="animate-fade-in inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-xs text-primary">
            <ShieldCheck className="size-3.5" /> بيئة تدريبية آمنة 100%
          </span>
          <h1 className="animate-fade-in mt-6 font-display text-4xl font-bold sm:text-6xl">
            Learn. Practice. <span className="text-gradient">Investigate.</span>
          </h1>
          <p className="animate-fade-in mx-auto mt-5 max-w-2xl text-base text-muted-foreground sm:text-lg">
            منصة تعليمية تفاعلية تساعدك على تعلم الأمن السيبراني وتطبيقه عمليًا من خلال سيناريوهات
            تدريبية واقعية داخل مركز عمليات أمنية.
          </p>
          <div className="animate-fade-in mt-9 flex flex-wrap justify-center gap-3">
            <Link
              to="/register"
              className="glow inline-flex items-center gap-2 rounded-xl bg-gradient-cyber px-6 py-3 font-medium text-primary-foreground"
            >
              Start Learning <ArrowLeft className="size-4" />
            </Link>
            <a
              href="#features"
              className="rounded-xl border border-border px-6 py-3 font-medium transition-colors hover:border-primary/60"
            >
              Explore Platform
            </a>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card/40">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-10 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex items-center gap-3">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/12 text-primary">
                <s.icon className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="font-display text-xl font-semibold">{s.value}</p>
                <p className="truncate text-xs text-muted-foreground">{s.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="features" className="mx-auto max-w-6xl px-4 py-20">
        <SectionHeading
          eyebrow="Features"
          title="كل ما تحتاجه لتصبح محلل أمن سيبراني"
          description="ستة أنظمة متكاملة تنقلك من المعرفة النظرية إلى التطبيق العملي."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <article key={f.title} className="panel hover-lift p-6">
              <span className="grid size-11 place-items-center rounded-xl bg-primary/12 text-primary">
                <f.icon className="size-5" />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-card/30">
        <div className="mx-auto max-w-6xl px-4 py-20">
          <SectionHeading
            eyebrow="Learning Journey"
            title="رحلتك داخل CyberVerse"
            description={`${courses.length} مسارات و ${totalLessons} درسًا تفاعليًا حتى الشهادة النهائية.`}
          />
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {journey.map((step, i) => (
              <li key={step} className="panel hover-lift p-5">
                <span className="font-mono text-sm text-primary">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="mt-2 font-medium">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20">
        <SectionHeading eyebrow="Testimonials" title="ماذا يقول المتعلمون" />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.name} className="panel p-6">
              <blockquote className="text-sm leading-relaxed text-muted-foreground">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-gradient-cyber text-sm font-semibold text-primary-foreground">
                  {t.name[0]}
                </span>
                <span>
                  <span className="block text-sm font-medium">{t.name}</span>
                  <span className="block text-xs text-muted-foreground">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-card/30">
        <div className="mx-auto max-w-3xl px-4 py-20">
          <SectionHeading eyebrow="FAQ" title="أسئلة شائعة" />
          <Accordion type="single" collapsible className="mt-10">
            {faqs.map((f) => (
              <AccordionItem key={f.q} value={f.q}>
                <AccordionTrigger className="text-start">{f.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
