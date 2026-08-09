import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter, SiteHeader } from "@/components/site/SiteChrome";
import { SectionHeading } from "@/components/cyber/ui";
import { Target, Users, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About CyberVerse — لماذا بنينا المنصة" },
      {
        name: "description",
        content: "تعرّف على رؤية CyberVerse وأهدافها وفئاتها المستهدفة في تعليم الأمن السيبراني عمليًا.",
      },
      { property: "og:title", content: "About CyberVerse" },
      { property: "og:description", content: "رؤية وأهداف منصة CyberVerse التعليمية." },
    ],
  }),
  component: AboutPage,
});

const goals = [
  "تعليم أساسيات الأمن السيبراني بلغة عربية واضحة",
  "تحسين التفكير التحليلي لدى المتعلم",
  "تدريب المستخدم على التحقيق في الحوادث",
  "توفير بيئة تدريبية آمنة تمامًا",
  "قياس تقدم المستخدم بدقة",
  "تقديم تجربة تعليمية تفاعلية وممتعة",
];

const audience = [
  { title: "Beginner", body: "لا يمتلك خبرة سابقة ويريد البدء من الصفر." },
  { title: "Student", body: "يدرس الأمن السيبراني ويبحث عن التدريب العملي." },
  { title: "Self Learner", body: "يريد تطوير مهاراته بشكل مستقل ومنظم." },
  { title: "Instructor", body: "يرفع محتوى جديد ويتابع تقدم الطلاب." },
];

function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-5xl px-4 py-16">
        <SectionHeading
          eyebrow="About"
          title="من التعلم النظري إلى التحقيق الفعلي"
          description="معظم الطلاب ينهون الكورسات دون أن يعرفوا كيف يبدأ التحقيق أو كيف تُقرأ السجلات. CyberVerse بُنيت لسد هذه الفجوة."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          <article className="panel p-6">
            <Target className="size-6 text-primary" />
            <h2 className="mt-3 font-display text-lg font-semibold">المشكلة</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              الطالب يمتلك معلومات نظرية لكنه يفتقد التطبيق: لا يعرف كيف يقرأ الـ Logs أو يربط
              الأحداث أو يكتب Incident Report.
            </p>
          </article>
          <article className="panel p-6">
            <ShieldCheck className="size-6 text-success" />
            <h2 className="mt-3 font-display text-lg font-semibold">الرؤية</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              منصة عربية حديثة تجعل تعلم الأمن السيبراني تجربة عملية ممتعة تدمج التعليم والتحديات
              والمحاكاة في مكان واحد.
            </p>
          </article>
          <article className="panel p-6">
            <Users className="size-6 text-secondary" />
            <h2 className="mt-3 font-display text-lg font-semibold">الفئة المستهدفة</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              المبتدئون والطلاب والمتعلمون ذاتيًا والمدرّبون الذين يبحثون عن بيئة تدريب واقعية.
            </p>
          </article>
        </div>

        <h2 className="mt-16 font-display text-2xl font-semibold">أهداف المشروع</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {goals.map((g) => (
            <li key={g} className="panel px-5 py-4 text-sm">
              {g}
            </li>
          ))}
        </ul>

        <h2 className="mt-16 font-display text-2xl font-semibold">المستخدمون</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {audience.map((a) => (
            <article key={a.title} className="panel hover-lift p-5">
              <h3 className="font-display font-semibold">{a.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{a.body}</p>
            </article>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
