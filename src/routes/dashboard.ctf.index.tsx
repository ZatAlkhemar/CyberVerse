import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { CheckCircle2, Clock, Flag, Zap } from "lucide-react";
import { DifficultyPill, PageHeader } from "@/components/cyber/ui";
import { challengeCategories, challenges } from "@/lib/cyber-data";
import { useCyberStore } from "@/lib/cyber-store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/dashboard/ctf/")({
  head: () => ({
    meta: [
      { title: "CTF Challenges — CyberVerse" },
      { name: "description", content: "تحديات Capture The Flag في لينكس والشبكات والتشفير والتحليل الجنائي." },
      { property: "og:title", content: "CTF Challenges — CyberVerse" },
      { property: "og:description", content: "تحديات عملية متدرجة الصعوبة داخل بيئة آمنة." },
    ],
  }),
  component: CtfIndex,
});

function CtfIndex() {
  const store = useCyberStore();
  const [category, setCategory] = useState("All");
  const list = challenges.filter((c) => category === "All" || c.category === category);

  return (
    <div className="space-y-6">
      <PageHeader
        title="CTF Platform"
        description={`${store.solvedChallenges.length} / ${challenges.length} تحديًا تم حله.`}
      />

      <div className="flex flex-wrap gap-2">
        {challengeCategories.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm transition-colors",
              category === c
                ? "border-primary bg-primary/15 text-primary"
                : "border-border text-muted-foreground hover:text-foreground",
            )}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((ch) => {
          const solved = store.solvedChallenges.includes(ch.id);
          return (
            <Link
              key={ch.id}
              to="/dashboard/ctf/$challengeId"
              params={{ challengeId: ch.id }}
              className="panel hover-lift flex flex-col p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-primary/12 text-primary">
                  <Flag className="size-5" />
                </span>
                <DifficultyPill level={ch.difficulty} />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold">{ch.title}</h3>
              <p className="text-xs text-primary">{ch.category}</p>
              <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{ch.description}</p>
              <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Clock className="size-3.5" /> {ch.minutes} min
                </span>
                <span className="flex items-center gap-1 text-warning">
                  <Zap className="size-3.5" /> {ch.xp} XP
                </span>
              </div>
              <span
                className={cn(
                  "mt-4 inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium",
                  solved
                    ? "border border-success/40 bg-success/10 text-success"
                    : "bg-gradient-cyber text-primary-foreground",
                )}
              >
                {solved ? (
                  <>
                    <CheckCircle2 className="size-4" /> Solved
                  </>
                ) : (
                  "Solve"
                )}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
