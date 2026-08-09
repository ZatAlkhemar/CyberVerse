import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { PageHeader } from "@/components/cyber/ui";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useCyberStore } from "@/lib/cyber-store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/dashboard/settings")({
  head: () => ({
    meta: [
      { title: "Settings — CyberVerse" },
      { name: "description", content: "تحكم في اللغة والمظهر والإشعارات وأمان حسابك." },
      { property: "og:title", content: "Settings — CyberVerse" },
      { property: "og:description", content: "إعدادات حسابك في CyberVerse." },
    ],
  }),
  component: SettingsPage,
});

const passwordSchema = z
  .object({
    password: z.string().min(8, "كلمة المرور يجب ألا تقل عن 8 أحرف").max(128),
    confirm: z.string(),
  })
  .refine((d) => d.password === d.confirm, { path: ["confirm"], message: "كلمتا المرور غير متطابقتين" });

function Row({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="panel grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 p-5">
      <div className="min-w-0">
        <p className="font-medium">{title}</p>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      {children}
    </div>
  );
}

function SettingsPage() {
  const store = useCyberStore();
  const navigate = useNavigate();
  const [pw, setPw] = useState({ password: "", confirm: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const changePassword = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = passwordSchema.safeParse(pw);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) next[String(issue.path[0])] = issue.message;
      setErrors(next);
      return;
    }
    setErrors({});
    setPw({ password: "", confirm: "" });
    toast.success("تم تحديث كلمة المرور");
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Settings" description="خصص تجربتك داخل المنصة." />

      <Row title="Language" description="لغة واجهة المنصة">
        <div className="flex gap-2">
          {(["ar", "en"] as const).map((l) => (
            <button
              key={l}
              onClick={() => store.update({ language: l })}
              className={cn(
                "rounded-lg border px-4 py-2 text-sm",
                store.language === l ? "border-primary bg-primary/15 text-primary" : "border-border",
              )}
            >
              {l === "ar" ? "العربية" : "English"}
            </button>
          ))}
        </div>
      </Row>

      <Row title="Theme" description="المظهر الداكن أو الفاتح">
        <div className="flex gap-2">
          {(["dark", "light"] as const).map((t) => (
            <button
              key={t}
              onClick={() => store.update({ theme: t })}
              className={cn(
                "rounded-lg border px-4 py-2 text-sm capitalize",
                store.theme === t ? "border-primary bg-primary/15 text-primary" : "border-border",
              )}
            >
              {t}
            </button>
          ))}
        </div>
      </Row>

      <Row title="Notifications" description="تلقي إشعارات الدروس والشارات والتحديات">
        <Switch
          checked={store.notificationsEnabled}
          onCheckedChange={(v) => store.update({ notificationsEnabled: v })}
        />
      </Row>

      <form onSubmit={changePassword} className="panel space-y-4 p-5" noValidate>
        <p className="font-medium">Change Password</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="password">New password</Label>
            <Input
              id="password"
              type="password"
              value={pw.password}
              onChange={(e) => setPw({ ...pw, password: e.target.value })}
            />
            {errors["password"] && <p className="text-xs text-danger">{errors["password"]}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="confirm">Confirm password</Label>
            <Input
              id="confirm"
              type="password"
              value={pw.confirm}
              onChange={(e) => setPw({ ...pw, confirm: e.target.value })}
            />
            {errors["confirm"] && <p className="text-xs text-danger">{errors["confirm"]}</p>}
          </div>
        </div>
        <Button type="submit" className="bg-gradient-cyber text-primary-foreground">
          Update password
        </Button>
      </form>

      <Row title="Delete Account" description="حذف الحساب وكل بيانات التقدم نهائيًا">
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="destructive">Delete</Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>هل أنت متأكد؟</AlertDialogTitle>
              <AlertDialogDescription>
                سيتم حذف حسابك وكل نقاطك وشهاداتك ولا يمكن التراجع عن هذا الإجراء.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>إلغاء</AlertDialogCancel>
              <AlertDialogAction
                onClick={() => {
                  store.reset();
                  toast.success("تم حذف الحساب");
                  navigate({ to: "/", replace: true });
                }}
              >
                تأكيد الحذف
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </Row>
    </div>
  );
}
