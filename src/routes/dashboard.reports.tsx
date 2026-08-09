import { createFileRoute } from "@tanstack/react-router";
import { FileText } from "lucide-react";
import { EmptyState, PageHeader } from "@/components/cyber/ui";
import { useCyberStore } from "@/lib/cyber-store";

export const Route = createFileRoute("/dashboard/reports")({
  head: () => ({
    meta: [
      { title: "Reports — CyberVerse" },
      { name: "description", content: "تقارير نشاطك التعليمي وتقارير الحوادث التي أنجزتها." },
      { property: "og:title", content: "Reports — CyberVerse" },
      { property: "og:description", content: "سجل نشاطك وتقاريرك داخل CyberVerse." },
    ],
  }),
  component: ReportsPage,
});

function ReportsPage() {
  const { activity } = useCyberStore();
  return (
    <div className="space-y-6">
      <PageHeader title="Reports" description="سجل مفصّل لكل نشاط قمت به داخل المنصة." />
      {activity.length === 0 ? (
        <EmptyState
          icon={<FileText className="size-6" />}
          title="لا توجد تقارير بعد"
          description="أنهِ درسًا أو اختبارًا أو تحديًا وسيظهر هنا سجل نشاطك بالتفصيل."
        />
      ) : (
        <div className="panel overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-border text-start text-muted-foreground">
              <tr>
                <th className="px-5 py-3 text-start font-medium">Activity</th>
                <th className="px-5 py-3 text-start font-medium">XP</th>
                <th className="px-5 py-3 text-start font-medium">Date</th>
              </tr>
            </thead>
            <tbody>
              {activity.map((a) => (
                <tr key={a.id} className="border-b border-border last:border-0">
                  <td className="px-5 py-3">{a.label}</td>
                  <td className="px-5 py-3 text-success">+{a.xp}</td>
                  <td className="px-5 py-3 text-muted-foreground">
                    {new Date(a.at).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
