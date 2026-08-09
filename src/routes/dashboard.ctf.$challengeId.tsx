import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { CheckCircle2, Clock, Download, Lightbulb, Lock, Target } from "lucide-react";
import { DifficultyPill, PageHeader } from "@/components/cyber/ui";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getChallenge } from "@/lib/cyber-data";
import { useCyberStore } from "@/lib/cyber-store";

export const Route = createFileRoute("/dashboard/ctf/$challengeId")({
  loader: ({ params }) => {
    const challenge = getChallenge(params.challengeId);
    if (!challenge) throw notFound();
    return { title: challenge.title, description: challenge.description };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Challenge unavailable — CyberVerse" }, { name: "robots", content: "noindex" }] };
    }
    return {
      meta: [
        { title: `${loaderData.title} — CyberVerse CTF` },
        { name: "description", content: loaderData.description.slice(0, 155) },
        { property: "og:title", content: `${loaderData.title} — CyberVerse CTF` },
        { property: "og:description", content: loaderData.description.slice(0, 155) },
      ],
    };
  },
  component: ChallengePage,
});

function ChallengePage() {
  const { challengeId } = Route.useParams();
  const store = useCyberStore();
  const challenge = getChallenge(challengeId);
  const [flag, setFlag] = useState("");
  const [seconds, setSeconds] = useState(0);
  const [wrong, setWrong] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, []);

  if (!challenge) return null;
  const solved = store.solvedChallenges.includes(challenge.id);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (flag.trim().toLowerCase() === challenge.flag.toLowerCase()) {
      store.solveChallenge(challenge.id, challenge.xp, challenge.title);
      setWrong(false);
      toast.success(`Correct flag! +${challenge.xp} XP`);
    } else {
      setWrong(true);
      toast.error("Wrong flag — Try Again");
    }
  };

  const mmss = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;

  return (
    <div className="space-y-6">
      <PageHeader
        title={challenge.title}
        description={challenge.category}
        action={
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 font-mono text-sm">
              <Clock className="size-4 text-primary" /> {mmss}
            </span>
            <DifficultyPill level={challenge.difficulty} />
          </div>
        }
      />

      <section className="panel space-y-4 p-6">
        <p className="text-sm text-muted-foreground">{challenge.description}</p>
        <div>
          <h2 className="font-display font-semibold">Scenario</h2>
          <p className="mt-1 text-sm text-muted-foreground">{challenge.scenario}</p>
        </div>
        <div>
          <h2 className="font-display font-semibold">Objectives</h2>
          <ul className="mt-2 space-y-2">
            {challenge.objectives.map((o) => (
              <li key={o} className="flex items-start gap-2 text-sm text-muted-foreground">
                <Target className="mt-0.5 size-4 shrink-0 text-primary" /> {o}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="panel p-6">
        <h2 className="font-display font-semibold">Training Files</h2>
        <p className="mt-1 text-xs text-muted-foreground">
          كل الملفات بيانات تدريبية مُصنّعة وآمنة تمامًا.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {challenge.files.map((f) => (
            <button
              key={f}
              onClick={() => toast.info("سيتم تفعيل التحميل عند ربط التخزين")}
              className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 font-mono text-xs hover:border-primary/60"
            >
              <Download className="size-3.5" /> {f}
            </button>
          ))}
        </div>
      </section>

      <section className="panel p-6">
        <h2 className="flex items-center gap-2 font-display font-semibold">
          <Lightbulb className="size-4 text-warning" /> Hints
        </h2>
        <div className="mt-3 space-y-3">
          {challenge.hints.map((hint, i) => {
            const key = `${challenge.id}#${i}`;
            const unlocked = hint.cost === 0 || store.unlockedHints.includes(key);
            return (
              <div key={key} className="rounded-xl border border-border p-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-medium">Hint {i + 1}</span>
                  {!unlocked && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        store.unlockHint(key, hint.cost);
                        toast.info(`تم فتح التلميح — ${hint.cost} XP`);
                      }}
                    >
                      <Lock className="me-1.5 size-3.5" /> Unlock ({hint.cost} XP)
                    </Button>
                  )}
                </div>
                {unlocked && <p className="mt-2 text-sm text-muted-foreground">{hint.text}</p>}
              </div>
            );
          })}
        </div>
      </section>

      <section className="panel p-6">
        <h2 className="font-display font-semibold">Submit Flag</h2>
        {solved ? (
          <div className="animate-fade-in mt-4 rounded-xl border border-success/40 bg-success/10 p-5 text-center">
            <CheckCircle2 className="mx-auto size-9 text-success" />
            <p className="mt-2 font-display text-lg font-semibold text-success">Challenge Solved!</p>
            <p className="mt-1 text-sm text-muted-foreground">+{challenge.xp} XP · Badge unlocked</p>
            <Button asChild variant="outline" className="mt-4">
              <Link to="/dashboard/ctf">العودة للتحديات</Link>
            </Button>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-4 flex flex-col gap-3 sm:flex-row">
            <Input
              value={flag}
              onChange={(e) => setFlag(e.target.value)}
              placeholder="CYBERVERSE{...}"
              className="font-mono"
              maxLength={120}
            />
            <Button type="submit" className="bg-gradient-cyber text-primary-foreground">
              Submit
            </Button>
          </form>
        )}
        {wrong && !solved && <p className="mt-3 text-sm text-danger">Wrong Flag — Try Again</p>}
      </section>
    </div>
  );
}
