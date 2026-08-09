import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { CheckCircle2, Circle, Clock, User } from "lucide-react";
import { DifficultyPill, ProgressBar } from "@/components/cyber/ui";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { getCourse } from "@/lib/cyber-data";
import { useCyberStore } from "@/lib/cyber-store";

export const Route = createFileRoute("/dashboard/academy/$courseId/")({
  loader: ({ params }) => {
    const course = getCourse(params.courseId);
    if (!course) throw notFound();
    return { title: course.title, description: course.description };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Course unavailable — CyberVerse" }, { name: "robots", content: "noindex" }] };
    }
    return {
      meta: [
        { title: `${loaderData.title} Course — CyberVerse` },
        { name: "description", content: loaderData.description.slice(0, 155) },
        { property: "og:title", content: `${loaderData.title} — CyberVerse Academy` },
        { property: "og:description", content: loaderData.description.slice(0, 155) },
      ],
    };
  },
  component: CoursePage,
});

function CoursePage() {
  const { courseId } = Route.useParams();
  const store = useCyberStore();
  const course = getCourse(courseId);
  if (!course) return null;
  const progress = store.courseProgress(course.id);

  return (
    <div className="space-y-6">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link to="/dashboard/academy">Academy</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{course.title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <section className="panel relative overflow-hidden p-7">
        <div className="cyber-grid absolute inset-0 opacity-40" />
        <div className="absolute -top-20 end-0 size-64 rounded-full bg-primary/20 blur-[100px]" />
        <div className="relative">
          <DifficultyPill level={course.difficulty} />
          <h1 className="mt-3 font-display text-3xl font-semibold">{course.title}</h1>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{course.description}</p>
          <div className="mt-5 flex flex-wrap items-center gap-5 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <User className="size-4" /> {course.instructor}
            </span>
            <span className="flex items-center gap-2">
              <Clock className="size-4" /> ~{course.hours} hours
            </span>
            <span>{course.lessonCount} lessons</span>
          </div>
          <div className="mt-5 max-w-md">
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Progress</span>
              <span>{progress}%</span>
            </div>
            <ProgressBar value={progress} className="mt-1.5 h-2.5" />
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold">Lessons</h2>
        {course.lessons.map((lesson, i) => {
          const done = store.isLessonDone(course.id, lesson.id);
          return (
            <Link
              key={lesson.id}
              to="/dashboard/academy/$courseId/$lessonId"
              params={{ courseId: course.id, lessonId: lesson.id }}
              className="panel hover-lift flex items-center gap-4 p-4"
            >
              {done ? (
                <CheckCircle2 className="size-5 shrink-0 text-success" />
              ) : (
                <Circle className="size-5 shrink-0 text-muted-foreground" />
              )}
              <span className="min-w-0 flex-1">
                <span className="block text-xs text-muted-foreground">Lesson {i + 1}</span>
                <span className="block truncate font-medium">{lesson.title}</span>
                <span className="block truncate text-sm text-muted-foreground">{lesson.summary}</span>
              </span>
              <span className="shrink-0 text-xs text-muted-foreground">{lesson.minutes} min</span>
            </Link>
          );
        })}
        <p className="pt-2 text-center text-xs text-muted-foreground">
          باقي دروس المسار ({course.lessonCount - course.lessons.length} درسًا) قيد الإضافة من لوحة
          المدرّب.
        </p>
      </section>
    </div>
  );
}
