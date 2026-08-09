import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, CheckCircle2, Download, FileText, Lightbulb, PlayCircle } from "lucide-react";
import { TerminalBox } from "@/components/cyber/ui";
import { Button } from "@/components/ui/button";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { getCourse, getLesson } from "@/lib/cyber-data";
import { useCyberStore } from "@/lib/cyber-store";

export const Route = createFileRoute("/dashboard/academy/$courseId/$lessonId")({
  loader: ({ params }) => {
    const lesson = getLesson(params.courseId, params.lessonId);
    if (!lesson) throw notFound();
    return { title: lesson.title, summary: lesson.summary };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Lesson unavailable — CyberVerse" }, { name: "robots", content: "noindex" }] };
    }
    return {
      meta: [
        { title: `${loaderData.title} — CyberVerse Academy` },
        { name: "description", content: loaderData.summary.slice(0, 155) },
        { property: "og:title", content: `${loaderData.title} — CyberVerse` },
        { property: "og:description", content: loaderData.summary.slice(0, 155) },
      ],
    };
  },
  component: LessonPage,
});

function LessonPage() {
  const { courseId, lessonId } = Route.useParams();
  const navigate = useNavigate();
  const store = useCyberStore();
  const course = getCourse(courseId);
  const lesson = getLesson(courseId, lessonId);
  if (!course || !lesson) return null;

  const index = course.lessons.findIndex((l) => l.id === lesson.id);
  const nextLesson = course.lessons[index + 1];
  const done = store.isLessonDone(courseId, lessonId);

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
            <BreadcrumbLink asChild>
              <Link to="/dashboard/academy/$courseId" params={{ courseId }}>
                {course.title}
              </Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage className="truncate">{lesson.title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="panel relative grid aspect-video w-full place-items-center overflow-hidden">
        <div className="cyber-grid absolute inset-0 opacity-60" />
        <div className="absolute size-72 rounded-full bg-primary/20 blur-[110px]" />
        <div className="relative text-center">
          <PlayCircle className="mx-auto size-14 text-primary animate-pulse-ring" />
          <p className="mt-3 font-display text-lg font-semibold">{lesson.title}</p>
          <p className="text-sm text-muted-foreground">شرح مرئي تفاعلي · {lesson.minutes} دقيقة</p>
        </div>
      </div>

      <article className="panel space-y-4 p-6">
        <h1 className="font-display text-2xl font-semibold">{lesson.title}</h1>
        {lesson.article.map((p) => (
          <p key={p} className="text-sm leading-relaxed text-muted-foreground">
            {p}
          </p>
        ))}
      </article>

      <section className="space-y-3">
        <h2 className="font-display text-lg font-semibold">Examples & Commands</h2>
        {lesson.commands.map((c) => (
          <TerminalBox key={c.code} label={c.label} code={c.code} />
        ))}
      </section>

      <section className="panel p-6">
        <h2 className="flex items-center gap-2 font-display text-lg font-semibold">
          <Lightbulb className="size-5 text-warning" /> Notes
        </h2>
        <ul className="mt-3 space-y-2">
          {lesson.notes.map((n) => (
            <li key={n} className="flex gap-2 text-sm text-muted-foreground">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
              {n}
            </li>
          ))}
        </ul>
      </section>

      <section className="panel p-6">
        <h2 className="flex items-center gap-2 font-display text-lg font-semibold">
          <FileText className="size-5 text-primary" /> Resources
        </h2>
        <ul className="mt-3 space-y-2">
          {lesson.resources.map((r) => (
            <li key={r.label}>
              <a
                href={r.href}
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
              >
                <Download className="size-4" /> {r.label}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button
          variant={done ? "outline" : "default"}
          className={done ? "" : "bg-gradient-cyber text-primary-foreground"}
          onClick={() => store.completeLesson(courseId, lessonId, lesson.title)}
          disabled={done}
        >
          {done ? (
            <>
              <CheckCircle2 className="me-2 size-4 text-success" /> تم إنهاء الدرس
            </>
          ) : (
            "Mark as completed (+20 XP)"
          )}
        </Button>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => navigate({ to: "/dashboard/quiz/$courseId/$lessonId", params: { courseId, lessonId } })}
          >
            Start Quiz
          </Button>
          {nextLesson && (
            <Button
              className="bg-gradient-cyber text-primary-foreground"
              onClick={() =>
                navigate({
                  to: "/dashboard/academy/$courseId/$lessonId",
                  params: { courseId, lessonId: nextLesson.id },
                })
              }
            >
              Next Lesson <ArrowLeft className="ms-2 size-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
