import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCyberStore } from "@/lib/cyber-store";

export const Route = createFileRoute("/register")({
  head: () => ({
    meta: [
      { title: "Create account — CyberVerse" },
      { name: "description", content: "أنشئ حسابك المجاني في CyberVerse وابدأ التعلم العملي اليوم." },
      { property: "og:title", content: "Create account — CyberVerse" },
      { property: "og:description", content: "التسجيل في منصة CyberVerse التعليمية." },
    ],
  }),
  component: RegisterPage,
});

const schema = z
  .object({
    fullName: z.string().trim().min(3, "الاسم الكامل مطلوب").max(80),
    username: z.string().trim().min(3, "اسم المستخدم مطلوب").max(30),
    email: z.string().trim().email("البريد الإلكتروني غير صالح").max(255),
    password: z.string().min(8, "كلمة المرور يجب ألا تقل عن 8 أحرف").max(128),
    confirm: z.string(),
  })
  .refine((d) => d.password === d.confirm, {
    path: ["confirm"],
    message: "كلمتا المرور غير متطابقتين",
  });

function RegisterPage() {
  const navigate = useNavigate();
  const { register, addXp } = useCyberStore();
  const [values, setValues] = useState({
    fullName: "",
    username: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const field = (name: keyof typeof values, label: string, type = "text", placeholder = "") => (
    <div className="space-y-2">
      <Label htmlFor={name}>{label}</Label>
      <Input
        id={name}
        type={type}
        placeholder={placeholder}
        value={values[name]}
        onChange={(e) => setValues({ ...values, [name]: e.target.value })}
      />
      {errors[name] !== undefined && <p className="text-xs text-danger">{errors[name]}</p>}
    </div>
  );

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
    register({
      fullName: parsed.data.fullName,
      username: parsed.data.username,
      email: parsed.data.email,
    });
    addXp(20, "Daily login bonus");
    toast.success("تم إنشاء الحساب — +20 XP");
    navigate({ to: "/dashboard" });
  };

  return (
    <AuthLayout
      title="Create your account"
      subtitle="ابدأ رحلتك العملية في الأمن السيبراني"
      footer={
        <>
          لديك حساب بالفعل؟{" "}
          <Link to="/login" className="text-primary hover:underline">
            تسجيل الدخول
          </Link>
        </>
      }
    >
      <form onSubmit={submit} className="space-y-4" noValidate>
        {field("fullName", "Full Name", "text", "Ahmed Hassan")}
        {field("username", "Username", "text", "cyber_ahmed")}
        {field("email", "Email", "email", "analyst@cyberverse.io")}
        {field("password", "Password", "password", "••••••••")}
        {field("confirm", "Confirm Password", "password", "••••••••")}
        <Button type="submit" className="w-full bg-gradient-cyber text-primary-foreground">
          Create account
        </Button>
      </form>
    </AuthLayout>
  );
}
