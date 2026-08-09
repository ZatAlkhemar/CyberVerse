import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, ListChecks } from "lucide-react";
import { PageHeader } from "@/components/cyber/ui";
import { courses } from "@/lib/cyber-data";
import { useCyberStore } from "@/lib/cyber-store";

export const Route = createFileRoute("/dashboard/quiz/")({
  head: () => ({
    meta: [
      { title: "Quizzes — CyberVerse" },
      { name: "description", content: "اختبر فهمك بعد كل درس واحصل على نقاط XP إضافية." },
      { property: "og:title", content: "Quizzes — CyberVerse" },
      { property: "og:description", content: "نظام الاختبارات التفاعلي في CyberVerse." },
    ],
  }),
  component: QuizIndex,
});

function QuizIndex() {
  const store = useCyberStore();
  return (
    <div className="space-y-6">
      <PageHeader title="Quiz Center" description="كل درس مصحوب باختبار قصير يمنحك حتى 80 XP." />
      {courses.map((course) => (
        <section key={course.id} className="space-y-3">
          <h2 className="font-display text-lg font-semibold">{course.title}</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {course.lessons.map((lesson) => {
              const score = store.quizScores[`${course.id}/${lesson.id}`];
              return (
                <Link
                  key={lesson.id}
                  to="/dashboard/quiz/$courseId/$lessonId"
                  params={{ courseId: course.id, lessonId: lesson.id }}
                  className="panel hover-lift flex items-center gap-3 p-4"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/12 text-primary">
                    <ListChecks className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-medium">{lesson.title}</span>
                    <span className="block text-xs text-muted-foreground">
                      {lesson.quiz.length} questions
                    </span>
                  </span>
                  {score !== undefined && (
                    <span className="flex shrink-0 items-center gap-1 text-sm text-success">
                      <CheckCircle2 className="size-4" /> {score}%
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
