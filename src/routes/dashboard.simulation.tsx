import { createFileRoute } from "@tanstack/react-router";
import { Radar, ShieldAlert, FileSearch, Network, Siren } from "lucide-react";
import { EmptyState, PageHeader } from "@/components/cyber/ui";

export const Route = createFileRoute("/dashboard/simulation")({
  head: () => ({
    meta: [
      { title: "Investigation Simulation — CyberVerse" },
      { name: "description", content: "محاكاة تحقيق في حادثة أمنية داخل شركة وهمية ببيانات تدريبية آمنة." },
      { property: "og:title", content: "Investigation Simulation — CyberVerse" },
      { property: "og:description", content: "بيئة SOC تدريبية لتحليل الأدلة وإصدار التقرير." },
    ],
  }),
  component: SimulationPage,
});

const phases = [
  { icon: Siren, title: "Alert Triage", body: "استقبال الإنذار الأولي وتحديد مدى خطورته." },
  { icon: FileSearch, title: "Log Analysis", body: "تحليل سجلات النظام والتطبيقات التدريبية." },
  { icon: Network, title: "Network Evidence", body: "فحص ملفات الشبكة التدريبية وتتبع الاتصالات." },
  { icon: ShieldAlert, title: "Containment", body: "اتخاذ قرار الاحتواء المناسب دون إتلاف الأدلة." },
];

function SimulationPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Investigation Simulation"
        description="وحدة المحاكاة داخل شركة NovaTech الوهمية — الجزء الثالث من خارطة الطريق."
      />

      <div className="grid gap-4 sm:grid-cols-2">
        {phases.map((p) => (
          <article key={p.title} className="panel p-6 opacity-90">
            <span className="grid size-11 place-items-center rounded-xl bg-primary/12 text-primary">
              <p.icon className="size-5" />
            </span>
            <h2 className="mt-4 font-display text-lg font-semibold">{p.title}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{p.body}</p>
            <span className="mt-4 inline-block rounded-full border border-warning/40 bg-warning/10 px-3 py-1 text-xs text-warning">
              Coming in Phase 3
            </span>
          </article>
        ))}
      </div>

      <EmptyState
        icon={<Radar className="size-6" />}
        title="وحدة المحاكاة قيد التجهيز"
        description="ستتضمن لوحة SOC كاملة، سجلات وملفات شبكة تدريبية، خط زمني للأحداث، وتقرير حادثة نهائي."
      />
    </div>
  );
}
