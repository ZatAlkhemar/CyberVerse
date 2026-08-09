import { createFileRoute, Link } from "@tanstack/react-router";
import * as Icons from "lucide-react";
import { DifficultyPill, PageHeader, ProgressBar } from "@/components/cyber/ui";
import { courses } from "@/lib/cyber-data";
import { useCyberStore } from "@/lib/cyber-store";

export const Route = createFileRoute("/dashboard/academy/")({
  head: () => ({
    meta: [
      { title: "Academy — CyberVerse" },
      { name: "description", content: "ستة مسارات تعليمية في الأمن السيبراني من لينكس حتى الاستجابة للحوادث." },
      { property: "og:title", content: "Academy — CyberVerse" },
      { property: "og:description", content: "مسارات CyberVerse التعليمية التفاعلية." },
    ],
  }),
  component: AcademyHome,
});

function CourseIcon({ name }: { name: string }) {
  const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[name] ?? Icons.BookOpen;
  return <Icon className="size-5" />;
}

function AcademyHome() {
  const store = useCyberStore();

  const continueTarget = courses
    .flatMap((c) => c.lessons.map((l) => ({ course: c, lesson: l })))
    .find(({ course, lesson }) => !store.isLessonDone(course.id, lesson.id));

  return (
    <div className="space-y-6">
      <PageHeader title="Academy" description="اختر مسارك وابدأ التعلم خطوة بخطوة." />

      {continueTarget && (
        <section className="panel relative overflow-hidden p-6">
          <div className="cyber-grid absolute inset-0 opacity-40" />
          <div className="relative grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 sm:flex sm:justify-between">
            <div className="min-w-0">
              <p className="text-xs tracking-wide text-primary uppercase">Continue Learning</p>
              <h2 className="mt-1 truncate font-display text-xl font-semibold">
                {continueTarget.lesson.title}
              </h2>
              <p className="text-sm text-muted-foreground">{continueTarget.course.title}</p>
            </div>
            <Link
              to="/dashboard/academy/$courseId/$lessonId"
              params={{ courseId: continueTarget.course.id, lessonId: continueTarget.lesson.id }}
              className="shrink-0 rounded-xl bg-gradient-cyber px-5 py-2.5 text-sm font-medium text-primary-foreground"
            >
              Continue
            </Link>
          </div>
        </section>
      )}

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => {
          const progress = store.courseProgress(course.id);
          return (
            <Link
              key={course.id}
              to="/dashboard/academy/$courseId"
              params={{ courseId: course.id }}
              className="panel hover-lift flex flex-col p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="grid size-11 place-items-center rounded-xl bg-gradient-cyber text-primary-foreground">
                  <CourseIcon name={course.icon} />
                </span>
                <DifficultyPill level={course.difficulty} />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold">{course.title}</h3>
              <p className="text-sm text-muted-foreground">{course.arabicTitle}</p>
              <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">{course.description}</p>
              <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
                <span>{course.lessonCount} Lessons</span>
                <span>~{course.hours}h</span>
              </div>
              <div className="mt-4">
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Progress</span>
                  <span>{progress}%</span>
                </div>
                <ProgressBar value={progress} className="mt-1.5" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
