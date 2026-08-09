import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Activity,
  BookOpen,
  Flag,
  Sparkles,
  Zap,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { PageHeader, ProgressBar, StatWidget } from "@/components/cyber/ui";
import { challenges, courses, totalLessons } from "@/lib/cyber-data";
import { levelFor, useCyberStore } from "@/lib/cyber-store";

export const Route = createFileRoute("/dashboard/")({
  head: () => ({
    meta: [
      { title: "Dashboard — CyberVerse" },
      { name: "description", content: "تابع مستواك ونقاطك وتقدمك التعليمي داخل منصة CyberVerse." },
      { property: "og:title", content: "Dashboard — CyberVerse" },
      { property: "og:description", content: "لوحة تحكم المتعلم في CyberVerse." },
    ],
  }),
  component: DashboardHome,
});

const weekly = [
  { day: "Sat", xp: 60 },
  { day: "Sun", xp: 120 },
  { day: "Mon", xp: 80 },
  { day: "Tue", xp: 200 },
  { day: "Wed", xp: 140 },
  { day: "Thu", xp: 260 },
  { day: "Fri", xp: 180 },
];

function DashboardHome() {
  const store = useCyberStore();
  const { current, next, progress } = levelFor(store.xp);

  const completedCourses = courses.filter((c) => store.courseProgress(c.id) === 100).length;
  const quizData = courses.slice(0, 5).map((c) => ({
    name: c.title.split(" ")[0],
    score: store.courseProgress(c.id),
  }));
  const ctfRate = Math.round((store.solvedChallenges.length / challenges.length) * 100);
  const overall = Math.round((store.completedLessons.length / totalLessons) * 100);

  const upcoming = courses
    .flatMap((c) => c.lessons.map((l) => ({ course: c, lesson: l })))
    .find(({ course, lesson }) => !store.isLessonDone(course.id, lesson.id));

  return (
    <div className="space-y-6">
      <PageHeader
        title={`أهلًا، ${store.user?.fullName?.split(" ")[0] ?? "Analyst"} 👋`}
        description="تابع تقدمك اليومي وواصل رحلتك نحو مستوى SOC Analyst."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatWidget icon={<Sparkles className="size-5" />} label="Current Level" value={`L${current.level} · ${current.name}`} />
        <StatWidget
          icon={<Zap className="size-5" />}
          label="XP Points"
          value={store.xp}
          hint={next ? `${next.xp - store.xp} XP للمستوى التالي` : "أعلى مستوى"}
        />
        <StatWidget icon={<BookOpen className="size-5" />} label="Completed Courses" value={completedCourses} />
        <StatWidget icon={<Flag className="size-5" />} label="Solved Challenges" value={store.solvedChallenges.length} />
      </div>

      <div className="panel p-6">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 sm:flex sm:justify-between">
          <div className="min-w-0">
            <p className="text-sm text-muted-foreground">XP Progress</p>
            <p className="font-display text-xl font-semibold">
              Level {current.level} — {current.name}
            </p>
          </div>
          <span className="shrink-0 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs text-primary">
            {progress}%
          </span>
        </div>
        <ProgressBar value={progress} className="mt-4 h-3" />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="panel p-6">
          <h2 className="font-display text-lg font-semibold">Weekly Learning Progress</h2>
          <div className="mt-4 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weekly}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="day" stroke="var(--color-muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    background: "var(--color-card)",
                    border: "1px solid var(--color-border)",
                    borderRadius: 12,
                  }}
                />
                <Line type="monotone" dataKey="xp" stroke="var(--color-primary)" strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="panel p-6">
          <h2 className="font-display text-lg font-semibold">Course Performance</h2>
          <div className="mt-4 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={quizData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="name" stroke="var(--color-muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    background: "var(--color-card)",
                    border: "1px solid var(--color-border)",
                    borderRadius: 12,
                  }}
                />
                <Bar dataKey="score" radius={[6, 6, 0, 0]}>
                  {quizData.map((_, i) => (
                    <Cell key={i} fill={i % 2 ? "var(--color-secondary)" : "var(--color-primary)"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="panel p-6 lg:col-span-2">
          <h2 className="font-display text-lg font-semibold">Recent Activity</h2>
          {store.activity.length === 0 ? (
            <p className="mt-4 text-sm text-muted-foreground">لا يوجد نشاط بعد — ابدأ أول درس الآن.</p>
          ) : (
            <ul className="mt-4 space-y-3">
              {store.activity.slice(0, 6).map((a) => (
                <li key={a.id} className="flex items-center gap-3 border-b border-border pb-3 last:border-0">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary/12 text-primary">
                    <Activity className="size-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm">{a.label}</span>
                    <span className="block text-xs text-muted-foreground">
                      {new Date(a.at).toLocaleString()}
                    </span>
                  </span>
                  <span className="shrink-0 text-sm font-medium text-success">+{a.xp}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="space-y-4">
          <div className="panel p-6">
            <h2 className="font-display text-lg font-semibold">Upcoming Lesson</h2>
            {upcoming ? (
              <>
                <p className="mt-3 text-sm text-muted-foreground">{upcoming.course.title}</p>
                <p className="font-medium">{upcoming.lesson.title}</p>
                <Link
                  to="/dashboard/academy/$courseId/$lessonId"
                  params={{ courseId: upcoming.course.id, lessonId: upcoming.lesson.id }}
                  className="mt-4 inline-flex rounded-lg bg-gradient-cyber px-4 py-2 text-sm font-medium text-primary-foreground"
                >
                  ابدأ الدرس
                </Link>
              </>
            ) : (
              <p className="mt-3 text-sm text-muted-foreground">أنهيت كل الدروس المتاحة 🎉</p>
            )}
          </div>

          <div className="panel p-6">
            <h2 className="font-display text-lg font-semibold">Overall Progress</h2>
            <div className="mt-4 space-y-3 text-sm">
              <div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Lessons</span>
                  <span>{overall}%</span>
                </div>
                <ProgressBar value={overall} className="mt-1.5" />
              </div>
              <div>
                <div className="flex justify-between text-muted-foreground">
                  <span>CTF Completion</span>
                  <span>{ctfRate}%</span>
                </div>
                <ProgressBar value={ctfRate} className="mt-1.5" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
