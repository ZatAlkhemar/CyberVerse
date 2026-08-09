import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { Mail, MapPin, MessageSquare } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/site/SiteChrome";
import { SectionHeading } from "@/components/cyber/ui";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact CyberVerse — تواصل معنا" },
      { name: "description", content: "راسل فريق CyberVerse لأي استفسار عن المنصة أو المحتوى التدريبي." },
      { property: "og:title", content: "Contact CyberVerse" },
      { property: "og:description", content: "تواصل مع فريق منصة CyberVerse." },
    ],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(2, "الاسم مطلوب").max(100),
  email: z.string().trim().email("البريد الإلكتروني غير صالح").max(255),
  message: z.string().trim().min(10, "الرسالة قصيرة جدًا").max(1000),
});

function ContactPage() {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(values);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) next[String(issue.path[0])] = issue.message;
      setErrors(next);
      return;
    }
    setErrors({});
    setValues({ name: "", email: "", message: "" });
    toast.success("تم استلام رسالتك، سنرد قريبًا");
  };

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-5xl px-4 py-16">
        <SectionHeading eyebrow="Contact" title="تواصل معنا" description="أي سؤال عن المنصة أو المحتوى؟ نحن هنا." />
        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-4">
            {[
              { icon: Mail, label: "Email", value: "support@cyberverse.io" },
              { icon: MessageSquare, label: "Response time", value: "خلال 24 ساعة" },
              { icon: MapPin, label: "Location", value: "Cairo, Egypt" },
            ].map((i) => (
              <div key={i.label} className="panel flex items-center gap-3 p-5">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/12 text-primary">
                  <i.icon className="size-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">{i.label}</p>
                  <p className="truncate text-sm font-medium">{i.value}</p>
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={submit} className="panel space-y-4 p-6" noValidate>
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                value={values.name}
                onChange={(e) => setValues({ ...values, name: e.target.value })}
              />
              {errors['name'] && <p className="text-xs text-danger">{errors['name']}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={values.email}
                onChange={(e) => setValues({ ...values, email: e.target.value })}
              />
              {errors['email'] && <p className="text-xs text-danger">{errors['email']}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                rows={5}
                value={values.message}
                onChange={(e) => setValues({ ...values, message: e.target.value })}
              />
              {errors['message'] && <p className="text-xs text-danger">{errors['message']}</p>}
            </div>
            <Button type="submit" className="bg-gradient-cyber text-primary-foreground">
              Send message
            </Button>
          </form>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
