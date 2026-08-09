import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({
    meta: [
      { title: "Reset password — CyberVerse" },
      { name: "description", content: "استعد الوصول إلى حسابك في CyberVerse عبر رابط إعادة التعيين." },
      { property: "og:title", content: "Reset password — CyberVerse" },
      { property: "og:description", content: "إعادة تعيين كلمة مرور حساب CyberVerse." },
    ],
  }),
  component: ForgotPasswordPage,
});

const schema = z.string().trim().email("البريد الإلكتروني غير صالح").max(255);

function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(email);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "خطأ");
      return;
    }
    setError("");
    setSent(true);
    toast.success("تم إرسال رابط إعادة التعيين");
  };

  return (
    <AuthLayout
      title="Forgot password"
      subtitle="أدخل بريدك الإلكتروني لإرسال رابط إعادة التعيين"
      footer={
        <Link to="/login" className="text-primary hover:underline">
          العودة لتسجيل الدخول
        </Link>
      }
    >
      {sent ? (
        <div className="rounded-xl border border-success/40 bg-success/10 p-5 text-center text-sm text-success">
          تم إرسال رابط إعادة تعيين كلمة المرور إلى {email}. تفقّد بريدك الإلكتروني.
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-4" noValidate>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="analyst@cyberverse.io"
            />
            {error && <p className="text-xs text-danger">{error}</p>}
          </div>
          <Button type="submit" className="w-full bg-gradient-cyber text-primary-foreground">
            Send reset link
          </Button>
        </form>
      )}
    </AuthLayout>
  );
}
