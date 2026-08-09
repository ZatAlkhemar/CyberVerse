import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { badgeCatalog, challenges, courses, levels } from "@/lib/cyber-data";

export type CyberUser = {
  fullName: string;
  username: string;
  email: string;
};

export type ActivityItem = {
  id: string;
  label: string;
  xp: number;
  at: number;
};

export type CertificateItem = {
  id: string;
  courseId: string;
  courseTitle: string;
  date: string;
};

export type NotificationItem = {
  id: string;
  title: string;
  body: string;
  at: number;
  read: boolean;
};

type State = {
  user: CyberUser | null;
  xp: number;
  completedLessons: string[];
  quizScores: Record<string, number>;
  solvedChallenges: string[];
  unlockedHints: string[];
  badges: string[];
  certificates: CertificateItem[];
  activity: ActivityItem[];
  notifications: NotificationItem[];
  theme: "dark" | "light";
  language: "ar" | "en";
  notificationsEnabled: boolean;
};

const STORAGE_KEY = "cyberverse.state.v1";

const initialState: State = {
  user: null,
  xp: 0,
  completedLessons: [],
  quizScores: {},
  solvedChallenges: [],
  unlockedHints: [],
  badges: [],
  certificates: [],
  activity: [],
  notifications: [],
  theme: "dark",
  language: "ar",
  notificationsEnabled: true,
};

export function levelFor(xp: number) {
  let current = levels[0]!;
  for (const l of levels) if (xp >= l.xp) current = l;
  const next = levels.find((l) => l.xp > xp);
  const span = next ? next.xp - current.xp : 1;
  const progress = next ? Math.round(((xp - current.xp) / span) * 100) : 100;
  return { current, next, progress };
}

type Ctx = State & {
  ready: boolean;
  login: (email: string) => void;
  register: (u: CyberUser) => void;
  logout: () => void;
  addXp: (amount: number, label: string) => void;
  completeLesson: (courseId: string, lessonId: string, title: string) => void;
  recordQuiz: (key: string, score: number) => number;
  solveChallenge: (id: string, xp: number, title: string) => void;
  unlockHint: (key: string, cost: number) => void;
  markNotificationsRead: () => void;
  update: (patch: Partial<State>) => void;
  reset: () => void;
  isLessonDone: (courseId: string, lessonId: string) => boolean;
  courseProgress: (courseId: string) => number;
};

const StoreContext = createContext<Ctx | null>(null);

export function CyberStoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(initialState);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setState({ ...initialState, ...JSON.parse(raw) });
    } catch {
      /* ignore corrupt state */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    document.documentElement.classList.toggle("light", state.theme === "light");
    document.documentElement.dir = state.language === "ar" ? "rtl" : "ltr";
  }, [state, ready]);

  const notify = useCallback((title: string, body: string) => {
    setState((s) => ({
      ...s,
      notifications: [
        { id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, title, body, at: Date.now(), read: false },
        ...s.notifications,
      ].slice(0, 30),
    }));
  }, []);

  const grantBadge = useCallback((id: string) => {
    setState((s) => (s.badges.includes(id) ? s : { ...s, badges: [...s.badges, id] }));
  }, []);

  const addXp = useCallback((amount: number, label: string) => {
    setState((s) => ({
      ...s,
      xp: s.xp + amount,
      activity: [
        { id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, label, xp: amount, at: Date.now() },
        ...s.activity,
      ].slice(0, 40),
    }));
  }, []);

  const value = useMemo<Ctx>(() => {
    const isLessonDone = (courseId: string, lessonId: string) =>
      state.completedLessons.includes(`${courseId}/${lessonId}`);

    const courseProgress = (courseId: string) => {
      const course = courses.find((c) => c.id === courseId);
      if (!course) return 0;
      const done = course.lessons.filter((l) => isLessonDone(courseId, l.id)).length;
      return Math.round((done / course.lessons.length) * 100);
    };

    return {
      ...state,
      ready,
      isLessonDone,
      courseProgress,
      login: (email) =>
        setState((s) => ({
          ...s,
          user: s.user ?? {
            fullName: email.split("@")[0] || "Cyber Student",
            username: email.split("@")[0] || "student",
            email,
          },
        })),
      register: (u) => setState((s) => ({ ...s, user: u })),
      logout: () => setState((s) => ({ ...s, user: null })),
      addXp,
      completeLesson: (courseId, lessonId, title) => {
        const key = `${courseId}/${lessonId}`;
        if (state.completedLessons.includes(key)) return;
        setState((s) => ({ ...s, completedLessons: [...s.completedLessons, key] }));
        addXp(20, `Completed lesson: ${title}`);
        notify("Lesson completed", `${title} — +20 XP`);
        const course = courses.find((c) => c.id === courseId);
        if (course) {
          const done = course.lessons.filter(
            (l) => state.completedLessons.includes(`${courseId}/${l.id}`) || l.id === lessonId,
          ).length;
          if (done === course.lessons.length) {
            addXp(200, `Completed course: ${course.title}`);
            notify("Course completed", `${course.title} — certificate is ready`);
            setState((s) =>
              s.certificates.some((c) => c.courseId === courseId)
                ? s
                : {
                    ...s,
                    certificates: [
                      ...s.certificates,
                      {
                        id: `CV-${courseId.toUpperCase().slice(0, 3)}-${Date.now().toString().slice(-6)}`,
                        courseId,
                        courseTitle: course.title,
                        date: new Date().toISOString().slice(0, 10),
                      },
                    ],
                  },
            );
            if (courseId === "linux") grantBadge("linux-master");
            if (courseId === "networking") grantBadge("networking-hero");
            grantBadge("first-certificate");
          }
        }
      },
      recordQuiz: (key, score) => {
        const earned = score === 100 ? 80 : score >= 60 ? 40 : 10;
        setState((s) => ({ ...s, quizScores: { ...s.quizScores, [key]: Math.max(score, s.quizScores[key] ?? 0) } }));
        addXp(earned, `Quiz ${key} — ${score}%`);
        notify("Quiz completed", `Score ${score}% — +${earned} XP`);
        if (score === 100) grantBadge("quiz-champion");
        return earned;
      },
      solveChallenge: (id, xp, title) => {
        if (state.solvedChallenges.includes(id)) return;
        setState((s) => ({ ...s, solvedChallenges: [...s.solvedChallenges, id] }));
        addXp(xp, `Solved challenge: ${title}`);
        notify("Challenge solved", `${title} — +${xp} XP`);
        grantBadge("ctf-beginner");
        const ch = challenges.find((c) => c.id === id);
        if (ch?.category === "Logs") grantBadge("log-detective");
        if (ch?.category === "Networking") grantBadge("packet-hunter");
        if (state.solvedChallenges.length + 1 >= 5) grantBadge("ctf-master");
      },
      unlockHint: (key, cost) => {
        if (state.unlockedHints.includes(key)) return;
        setState((s) => ({ ...s, unlockedHints: [...s.unlockedHints, key], xp: Math.max(0, s.xp - cost) }));
      },
      markNotificationsRead: () =>
        setState((s) => ({ ...s, notifications: s.notifications.map((n) => ({ ...n, read: true })) })),
      update: (patch) => setState((s) => ({ ...s, ...patch })),
      reset: () => setState(initialState),
    };
  }, [state, ready, addXp, notify, grantBadge]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useCyberStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useCyberStore must be used inside CyberStoreProvider");
  return ctx;
}

export function useEarnedBadges() {
  const { badges } = useCyberStore();
  return badgeCatalog.map((b) => ({ ...b, earned: badges.includes(b.id) }));
}
