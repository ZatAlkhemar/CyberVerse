import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Crown } from "lucide-react";
import { PageHeader } from "@/components/cyber/ui";
import { challenges, courses, leaderboardSeed } from "@/lib/cyber-data";
import { levelFor, useCyberStore } from "@/lib/cyber-store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/dashboard/leaderboard")({
  head: () => ({
    meta: [
      { title: "Leaderboard — CyberVerse" },
      { name: "description", content: "ترتيب أفضل المتعلمين في CyberVerse حسب النقاط والإنجازات." },
      { property: "og:title", content: "Leaderboard — CyberVerse" },
      { property: "og:description", content: "تنافس مع بقية المتعلمين على القمة." },
    ],
  }),
  component: LeaderboardPage,
});

const filters = ["Weekly", "Monthly", "All Time"] as const;

function LeaderboardPage() {
  const store = useCyberStore();
  const [filter, setFilter] = useState<(typeof filters)[number]>("All Time");
  const factor = filter === "Weekly" ? 0.18 : filter === "Monthly" ? 0.55 : 1;

  const me = {
    name: store.user?.fullName ?? "You",
    username: store.user?.username ?? "you",
    xp: store.xp,
    level: levelFor(store.xp).current.level,
    courses: courses.filter((c) => store.courseProgress(c.id) === 100).length,
    challenges: store.solvedChallenges.length,
    certificates: store.certificates.length,
    isMe: true,
  };

  const rows = [
    ...leaderboardSeed.map((u) => ({ ...u, xp: Math.round(u.xp * factor), isMe: false })),
    me,
  ].sort((a, b) => b.xp - a.xp);

  return (
    <div className="space-y-6">
      <PageHeader title="Leaderboard" description={`أفضل المتعلمين — ${challenges.length} تحديًا متاحًا.`} />

      <div className="flex gap-2">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm transition-colors",
              filter === f
                ? "border-primary bg-primary/15 text-primary"
                : "border-border text-muted-foreground hover:text-foreground",
            )}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="panel overflow-x-auto">
        <table className="w-full min-w-[720px] text-sm">
          <thead className="border-b border-border text-muted-foreground">
            <tr>
              <th className="px-4 py-3 text-start font-medium">Rank</th>
              <th className="px-4 py-3 text-start font-medium">Name</th>
              <th className="px-4 py-3 text-start font-medium">XP</th>
              <th className="px-4 py-3 text-start font-medium">Level</th>
              <th className="px-4 py-3 text-start font-medium">Courses</th>
              <th className="px-4 py-3 text-start font-medium">Challenges</th>
              <th className="px-4 py-3 text-start font-medium">Certificates</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((u, i) => (
              <tr
                key={u.username}
                className={cn(
                  "border-b border-border last:border-0",
                  u.isMe && "bg-primary/8 text-primary",
                )}
              >
                <td className="px-4 py-3">
                  <span className="flex items-center gap-1.5">
                    {i === 0 && <Crown className="size-4 text-warning" />}#{i + 1}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="flex items-center gap-2.5">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-gradient-cyber text-xs font-semibold text-primary-foreground">
                      {u.name[0]}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate font-medium">{u.name}</span>
                      <span className="block text-xs text-muted-foreground">@{u.username}</span>
                    </span>
                  </span>
                </td>
                <td className="px-4 py-3 font-mono">{u.xp}</td>
                <td className="px-4 py-3">L{u.level}</td>
                <td className="px-4 py-3">{u.courses}</td>
                <td className="px-4 py-3">{u.challenges}</td>
                <td className="px-4 py-3">{u.certificates}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
