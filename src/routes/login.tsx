import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCyberStore } from "@/lib/cyber-store";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Login — CyberVerse" },
      { name: "description", content: "سجّل الدخول إلى حسابك في CyberVerse وتابع رحلتك التعليمية." },
      { property: "og:title", content: "Login — CyberVerse" },
      { property: "og:description", content: "الدخول إلى منصة CyberVerse التعليمية." },
    ],
  }),
  component: LoginPage,
});

const schema = z.object({
  email: z.string().trim().email("البريد الإلكتروني غير صالح").max(255),
  password: z.string().min(8, "كلمة المرور يجب ألا تقل عن 8 أحرف").max(128),
});

function LoginPage() {
  const navigate = useNavigate();
  const { login } = useCyberStore();
  const [values, setValues] = useState({ email: "", password: "" });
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
    login(parsed.data.email);
    toast.success("تم تسجيل الدخول بنجاح");
    navigate({ to: "/dashboard" });
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="سجّل الدخول لمتابعة رحلتك في الأمن السيبراني"
      footer={
        <>
          ليس لديك حساب؟{" "}
          <Link to="/register" className="text-primary hover:underline">
            أنشئ حسابًا
          </Link>
        </>
      }
    >
      <form onSubmit={submit} className="space-y-4" noValidate>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            value={values.email}
            onChange={(e) => setValues({ ...values, email: e.target.value })}
            placeholder="analyst@cyberverse.io"
          />
          {errors['email'] && <p className="text-xs text-danger">{errors['email']}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            type="password"
            value={values.password}
            onChange={(e) => setValues({ ...values, password: e.target.value })}
            placeholder="••••••••"
          />
          {errors['password'] && <p className="text-xs text-danger">{errors['password']}</p>}
        </div>
        <div className="flex items-center justify-between gap-3">
          <label className="flex items-center gap-2 text-sm text-muted-foreground">
            <Checkbox id="remember" /> Remember me
          </label>
          <Link to="/forgot-password" className="text-sm text-primary hover:underline">
            Forgot password?
          </Link>
        </div>
        <Button type="submit" className="w-full bg-gradient-cyber text-primary-foreground">
          Login
        </Button>
      </form>
    </AuthLayout>
  );
}
