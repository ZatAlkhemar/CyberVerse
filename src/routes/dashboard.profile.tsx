import { createFileRoute } from "@tanstack/react-router";
import * as Icons from "lucide-react";
import { PageHeader, ProgressBar, StatWidget } from "@/components/cyber/ui";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { challenges, courses, levels, xpRules } from "@/lib/cyber-data";
import { levelFor, useCyberStore, useEarnedBadges } from "@/lib/cyber-store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/dashboard/profile")({
  head: () => ({
    meta: [
      { title: "Profile — CyberVerse" },
      { name: "description", content: "ملفك الشخصي: المستوى، النقاط، الشارات، الكورسات والشهادات." },
      { property: "og:title", content: "Profile — CyberVerse" },
      { property: "og:description", content: "ملخص إنجازاتك داخل منصة CyberVerse." },
    ],
  }),
  component: ProfilePage,
});

function BadgeIcon({ name }: { name: string }) {
  const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[name] ?? Icons.Award;
  return <Icon className="size-5" />;
}

function ProfilePage() {
  const store = useCyberStore();
  const badges = useEarnedBadges();
  const { current, next, progress } = levelFor(store.xp);

  return (
    <div className="space-y-6">
      <PageHeader title="Profile" description="كل إنجازاتك في مكان واحد." />

      <section className="panel relative overflow-hidden p-7">
        <div className="cyber-grid absolute inset-0 opacity-40" />
        <div className="relative grid grid-cols-[auto_minmax(0,1fr)] items-center gap-5">
          <span className="grid size-20 shrink-0 place-items-center rounded-2xl bg-gradient-cyber font-display text-2xl font-bold text-primary-foreground">
            {(store.user?.fullName ?? "CV").slice(0, 2).toUpperCase()}
          </span>
          <div className="min-w-0">
            <h2 className="truncate font-display text-2xl font-semibold">
              {store.user?.fullName ?? "CyberVerse Student"}
            </h2>
            <p className="truncate text-sm text-muted-foreground">{store.user?.email}</p>
            <p className="mt-1 text-sm text-primary">
              Level {current.level} · {current.name}
            </p>
            <ProgressBar value={progress} className="mt-3 max-w-sm" />
            <p className="mt-1.5 text-xs text-muted-foreground">
              {store.xp} XP{next ? ` / ${next.xp} XP` : " — أعلى مستوى"}
            </p>
          </div>
        </div>
      </section>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatWidget icon={<Icons.Zap className="size-5" />} label="Total XP" value={store.xp} />
        <StatWidget
          icon={<Icons.BookOpen className="size-5" />}
          label="Lessons Completed"
          value={store.completedLessons.length}
        />
        <StatWidget
          icon={<Icons.Flag className="size-5" />}
          label="Challenges"
          value={`${store.solvedChallenges.length}/${challenges.length}`}
        />
        <StatWidget
          icon={<Icons.Award className="size-5" />}
          label="Certificates"
          value={store.certificates.length}
        />
      </div>

      <Tabs defaultValue="badges">
        <TabsList>
          <TabsTrigger value="badges">Badges</TabsTrigger>
          <TabsTrigger value="courses">Courses</TabsTrigger>
          <TabsTrigger value="levels">Levels</TabsTrigger>
          <TabsTrigger value="xp">XP Rules</TabsTrigger>
        </TabsList>

        <TabsContent value="badges" className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {badges.map((b) => (
            <article
              key={b.id}
              className={cn("panel flex items-center gap-3 p-5", !b.earned && "opacity-50")}
            >
              <span
                className={cn(
                  "grid size-11 shrink-0 place-items-center rounded-xl",
                  b.earned ? "bg-gradient-cyber text-primary-foreground" : "bg-muted text-muted-foreground",
                )}
              >
                <BadgeIcon name={b.icon} />
              </span>
              <span className="min-w-0">
                <span className="block truncate font-medium">{b.name}</span>
                <span className="block text-xs text-muted-foreground">{b.description}</span>
              </span>
            </article>
          ))}
        </TabsContent>

        <TabsContent value="courses" className="mt-4 space-y-3">
          {courses.map((c) => (
            <div key={c.id} className="panel p-5">
              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="truncate font-medium">{c.title}</span>
                <span className="shrink-0 text-muted-foreground">{store.courseProgress(c.id)}%</span>
              </div>
              <ProgressBar value={store.courseProgress(c.id)} className="mt-2" />
            </div>
          ))}
        </TabsContent>

        <TabsContent value="levels" className="mt-4 grid gap-3 sm:grid-cols-2">
          {levels.map((l) => (
            <div
              key={l.level}
              className={cn(
                "panel flex items-center justify-between gap-3 p-4 text-sm",
                store.xp >= l.xp ? "border-primary/50" : "opacity-60",
              )}
            >
              <span className="font-medium">
                L{l.level} — {l.name}
              </span>
              <span className="shrink-0 font-mono text-xs text-muted-foreground">{l.xp} XP</span>
            </div>
          ))}
        </TabsContent>

        <TabsContent value="xp" className="mt-4 grid gap-3 sm:grid-cols-2">
          {xpRules.map((r) => (
            <div key={r.label} className="panel flex items-center justify-between gap-3 p-4 text-sm">
              <span>{r.label}</span>
              <span className="shrink-0 font-medium text-success">+{r.xp} XP</span>
            </div>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
