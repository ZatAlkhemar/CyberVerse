import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { Award, Download, QrCode } from "lucide-react";
import { EmptyState, PageHeader } from "@/components/cyber/ui";
import { Button } from "@/components/ui/button";
import { useCyberStore } from "@/lib/cyber-store";

export const Route = createFileRoute("/dashboard/certificates")({
  head: () => ({
    meta: [
      { title: "Certificates — CyberVerse" },
      { name: "description", content: "شهادات إتمام المسارات مع معرّف فريد ورمز QR للتحقق." },
      { property: "og:title", content: "Certificates — CyberVerse" },
      { property: "og:description", content: "شهاداتك المعتمدة من منصة CyberVerse." },
    ],
  }),
  component: CertificatesPage,
});

function CertificatesPage() {
  const { certificates, user } = useCyberStore();

  return (
    <div className="space-y-6">
      <PageHeader title="Certificates" description="تُصدر الشهادة تلقائيًا بعد إنهاء كل مسار بالكامل." />

      {certificates.length === 0 ? (
        <EmptyState
          icon={<Award className="size-6" />}
          title="لا توجد شهادات بعد"
          description="أكمل جميع دروس أي مسار داخل الأكاديمية ليتم إصدار شهادتك تلقائيًا."
        />
      ) : (
        <div className="grid gap-5 lg:grid-cols-2">
          {certificates.map((c) => (
            <article key={c.id} className="panel relative overflow-hidden p-7">
              <div className="cyber-grid absolute inset-0 opacity-40" />
              <div className="relative">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-xs tracking-widest text-primary uppercase">
                      Certificate of Completion
                    </p>
                    <h2 className="mt-2 font-display text-2xl font-semibold">{c.courseTitle}</h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {user?.fullName ?? "CyberVerse Student"}
                    </p>
                  </div>
                  <span className="grid size-16 shrink-0 place-items-center rounded-xl border border-border bg-muted/40">
                    <QrCode className="size-9 text-muted-foreground" />
                  </span>
                </div>
                <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <dt className="text-xs text-muted-foreground">Completion Date</dt>
                    <dd>{c.date}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">Certificate ID</dt>
                    <dd className="truncate font-mono text-xs">{c.id}</dd>
                  </div>
                </dl>
                <div className="mt-6 flex items-end justify-between gap-4">
                  <span className="font-display text-lg italic text-muted-foreground">CyberVerse</span>
                  <Button
                    variant="outline"
                    onClick={() => toast.info("سيتم تفعيل تحميل PDF عند ربط الخدمة الخلفية")}
                  >
                    <Download className="me-2 size-4" /> Download PDF
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
