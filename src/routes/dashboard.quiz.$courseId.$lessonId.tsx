import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { QuizRunner } from "@/components/cyber/QuizRunner";
import { PageHeader } from "@/components/cyber/ui";
import { Button } from "@/components/ui/button";
import { getCourse, getLesson } from "@/lib/cyber-data";

export const Route = createFileRoute("/dashboard/quiz/$courseId/$lessonId")({
  loader: ({ params }) => {
    const lesson = getLesson(params.courseId, params.lessonId);
    if (!lesson) throw notFound();
    return { title: lesson.title };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Quiz unavailable — CyberVerse" }, { name: "robots", content: "noindex" }] };
    }
    return {
      meta: [
        { title: `Quiz: ${loaderData.title} — CyberVerse` },
        { name: "description", content: `اختبر معلوماتك في درس ${loaderData.title} واكسب نقاط XP.` },
        { property: "og:title", content: `Quiz: ${loaderData.title} — CyberVerse` },
        { property: "og:description", content: "اختبار تفاعلي قصير مع شرح لكل إجابة." },
      ],
    };
  },
  component: QuizPage,
});

function QuizPage() {
  const { courseId, lessonId } = Route.useParams();
  const course = getCourse(courseId);
  const lesson = getLesson(courseId, lessonId);
  if (!course || !lesson) return null;

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Quiz — ${lesson.title}`}
        description={course.title}
        action={
          <Button variant="outline" asChild>
            <Link to="/dashboard/academy/$courseId/$lessonId" params={{ courseId, lessonId }}>
              العودة للدرس
            </Link>
          </Button>
        }
      />
      <QuizRunner
        quizKey={`${courseId}/${lessonId}`}
        title={lesson.title}
        questions={lesson.quiz}
      />
    </div>
  );
}
