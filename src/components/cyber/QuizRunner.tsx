import { useMemo, useState } from "react";
import { CheckCircle2, XCircle, RotateCcw, Trophy } from "lucide-react";
import type { QuizQuestion } from "@/lib/cyber-data";
import { Button } from "@/components/ui/button";
import { ProgressBar } from "@/components/cyber/ui";
import { useCyberStore } from "@/lib/cyber-store";
import { cn } from "@/lib/utils";

export function QuizRunner({
  quizKey,
  title,
  questions,
  onFinish,
}: {
  quizKey: string;
  title: string;
  questions: QuizQuestion[];
  onFinish?: () => void;
}) {
  const { recordQuiz } = useCyberStore();
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [done, setDone] = useState(false);
  const [earned, setEarned] = useState(0);

  const question = questions[index];
  const score = useMemo(
    () => Math.round((correctCount / questions.length) * 100),
    [correctCount, questions.length],
  );

  if (!question) return null;

  const check = () => {
    if (!selected) return;
    setRevealed(true);
    if (selected === question.answer) setCorrectCount((c) => c + 1);
  };

  const next = () => {
    if (index + 1 >= questions.length) {
      const finalCorrect = correctCount;
      const finalScore = Math.round((finalCorrect / questions.length) * 100);
      setEarned(recordQuiz(quizKey, finalScore));
      setDone(true);
      onFinish?.();
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
    setRevealed(false);
  };

  const restart = () => {
    setIndex(0);
    setSelected(null);
    setRevealed(false);
    setCorrectCount(0);
    setDone(false);
  };

  if (done) {
    return (
      <div className="panel animate-fade-in p-8 text-center">
        <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-gradient-cyber">
          <Trophy className="size-8 text-primary-foreground" />
        </span>
        <h3 className="mt-5 font-display text-2xl font-semibold">Score {score}%</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          أجبت بشكل صحيح على {correctCount} من {questions.length} أسئلة.
        </p>
        <p className="mt-4 inline-block rounded-full border border-success/40 bg-success/10 px-4 py-1.5 text-sm text-success">
          XP Earned +{earned} XP
        </p>
        <div className="mt-6">
          <Button variant="outline" onClick={restart}>
            <RotateCcw className="me-2 size-4" /> إعادة المحاولة
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="panel p-6">
      <div className="flex items-center justify-between gap-3 text-sm text-muted-foreground">
        <span className="truncate">{title}</span>
        <span className="shrink-0 font-mono">
          {index + 1} / {questions.length}
        </span>
      </div>
      <ProgressBar value={(index / questions.length) * 100} className="mt-3" />

      <h3 className="mt-6 font-display text-lg font-semibold">{question.prompt}</h3>

      <div className="mt-5 space-y-2.5">
        {(question.options ?? []).map((option) => {
          const isAnswer = option === question.answer;
          const isPicked = option === selected;
          return (
            <button
              key={option}
              onClick={() => !revealed && setSelected(option)}
              className={cn(
                "flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-start text-sm transition-colors",
                revealed && isAnswer && "border-success/60 bg-success/10 text-success",
                revealed && isPicked && !isAnswer && "border-danger/60 bg-danger/10 text-danger",
                !revealed && isPicked && "border-primary bg-primary/10",
                !revealed && !isPicked && "border-border hover:border-primary/50",
              )}
            >
              <span>{option}</span>
              {revealed && isAnswer && <CheckCircle2 className="size-4 shrink-0" />}
              {revealed && isPicked && !isAnswer && <XCircle className="size-4 shrink-0" />}
            </button>
          );
        })}
      </div>

      {revealed && (
        <div className="animate-fade-in mt-5 rounded-xl border border-border bg-muted/40 p-4 text-sm">
          <p className={cn("font-medium", selected === question.answer ? "text-success" : "text-danger")}>
            {selected === question.answer ? "Correct ✅" : "Wrong ❌"}
          </p>
          <p className="mt-1 text-muted-foreground">{question.explanation}</p>
        </div>
      )}

      <div className="mt-6 flex justify-end">
        {revealed ? (
          <Button onClick={next} className="bg-gradient-cyber text-primary-foreground">
            {index + 1 >= questions.length ? "إنهاء الاختبار" : "السؤال التالي"}
          </Button>
        ) : (
          <Button onClick={check} disabled={!selected} className="bg-gradient-cyber text-primary-foreground">
            تحقق من الإجابة
          </Button>
        )}
      </div>
    </div>
  );
}
