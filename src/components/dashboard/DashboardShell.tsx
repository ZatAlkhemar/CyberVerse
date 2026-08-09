import { Link, Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import {
  Award,
  Bell,
  BookOpen,
  Flag,
  Home,
  LayoutDashboard,
  ListChecks,
  LogOut,
  Menu,
  Moon,
  Radar,
  Search,
  Settings,
  Sun,
  Trophy,
  User,
  FileText,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import { ProgressBar } from "@/components/cyber/ui";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { levelFor, useCyberStore } from "@/lib/cyber-store";
import { cn } from "@/lib/utils";

const nav = [
  { to: "/dashboard", label: "Home", icon: LayoutDashboard, exact: true },
  { to: "/dashboard/academy", label: "Academy", icon: BookOpen },
  { to: "/dashboard/quiz", label: "Quiz", icon: ListChecks },
  { to: "/dashboard/ctf", label: "CTF", icon: Flag },
  { to: "/dashboard/simulation", label: "Simulation", icon: Radar },
  { to: "/dashboard/reports", label: "Reports", icon: FileText },
  { to: "/dashboard/certificates", label: "Certificates", icon: Award },
  { to: "/dashboard/leaderboard", label: "Leaderboard", icon: Trophy },
  { to: "/dashboard/profile", label: "Profile", icon: User },
  { to: "/dashboard/settings", label: "Settings", icon: Settings },
] satisfies { to: string; label: string; icon: typeof Home; exact?: boolean }[];

const mobileNav = nav.slice(0, 5);

function NavList({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <nav className="flex flex-col gap-1">
      {nav.map((item) => {
        const active = item.exact === true ? pathname === item.to : pathname.startsWith(item.to);
        return (
          <Link
            key={item.to}
            to={item.to}
            onClick={onNavigate}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors",
              active
                ? "bg-primary/15 font-medium text-primary"
                : "text-muted-foreground hover:bg-sidebar-accent hover:text-foreground",
            )}
          >
            <item.icon className="size-4 shrink-0" />
            <span className="truncate">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

function LevelCard() {
  const { xp } = useCyberStore();
  const { current, next, progress } = levelFor(xp);
  return (
    <div className="rounded-xl border border-sidebar-border bg-sidebar-accent/50 p-4">
      <p className="text-xs text-muted-foreground">Level {current.level}</p>
      <p className="font-display text-sm font-semibold">{current.name}</p>
      <ProgressBar value={progress} className="mt-3" />
      <p className="mt-2 text-xs text-muted-foreground">
        {xp} XP {next ? `/ ${next.xp} XP` : "— max level"}
      </p>
    </div>
  );
}

export function DashboardShell() {
  const navigate = useNavigate();
  const store = useCyberStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const unread = store.notifications.filter((n) => !n.read).length;

  useEffect(() => {
    if (store.ready && !store.user) navigate({ to: "/login", replace: true });
  }, [store.ready, store.user, navigate]);

  const initials = (store.user?.fullName ?? "CV")
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="flex min-h-screen w-full bg-background">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col gap-6 border-e border-sidebar-border bg-sidebar p-4 lg:flex">
        <Logo />
        <NavList />
        <div className="mt-auto flex flex-col gap-3">
          <LevelCard />
          <Button
            variant="ghost"
            className="justify-start gap-3 text-muted-foreground"
            onClick={() => {
              store.logout();
              navigate({ to: "/login", replace: true });
            }}
          >
            <LogOut className="size-4" /> Sign out
          </Button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 border-b border-border bg-background/85 px-4 py-3 backdrop-blur">
          <div className="flex items-center gap-2 lg:hidden">
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Open menu">
                  <Menu className="size-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-72 bg-sidebar p-4">
                <SheetTitle className="sr-only">Navigation</SheetTitle>
                <div className="flex h-full flex-col gap-6">
                  <Logo />
                  <NavList onNavigate={() => setMobileOpen(false)} />
                  <div className="mt-auto">
                    <LevelCard />
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
          <div className="hidden lg:block" />

          <div className="relative min-w-0">
            <Search className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && query.trim())
                  navigate({ to: "/dashboard/academy", search: undefined as never });
              }}
              placeholder="Search courses, lessons, challenges…"
              className="ps-9"
            />
          </div>

          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              aria-label="Toggle theme"
              onClick={() => store.update({ theme: store.theme === "dark" ? "light" : "dark" })}
            >
              {store.theme === "dark" ? <Sun className="size-5" /> : <Moon className="size-5" />}
            </Button>
            <DropdownMenu onOpenChange={(o) => o && store.markNotificationsRead()}>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Notifications" className="relative">
                  <Bell className="size-5" />
                  {unread > 0 && (
                    <span className="absolute end-1.5 top-1.5 size-2 rounded-full bg-danger animate-pulse-ring" />
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80">
                <DropdownMenuLabel>Notifications</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {store.notifications.length === 0 ? (
                  <p className="px-3 py-6 text-center text-sm text-muted-foreground">لا توجد إشعارات بعد</p>
                ) : (
                  store.notifications.slice(0, 8).map((n) => (
                    <div key={n.id} className="px-3 py-2">
                      <p className="text-sm font-medium">{n.title}</p>
                      <p className="text-xs text-muted-foreground">{n.body}</p>
                    </div>
                  ))
                )}
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="grid size-9 place-items-center rounded-full bg-gradient-cyber text-sm font-semibold text-primary-foreground">
                  {initials}
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel className="truncate">{store.user?.email ?? "Guest"}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link to="/dashboard/profile">
                    <User className="me-2 size-4" /> Profile
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/dashboard/settings">
                    <Settings className="me-2 size-4" /> Settings
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() => {
                    store.logout();
                    navigate({ to: "/login", replace: true });
                  }}
                >
                  <LogOut className="me-2 size-4" /> Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <main className="min-w-0 flex-1 p-4 pb-24 sm:p-6 lg:pb-6">
          <div className="animate-fade-in mx-auto max-w-6xl">
            <Outlet />
          </div>
        </main>

        <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-border bg-background/95 backdrop-blur lg:hidden">
          {mobileNav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="flex flex-col items-center gap-1 py-2.5 text-[11px] text-muted-foreground"
              activeProps={{ className: "text-primary" }}
              activeOptions={{ exact: item.exact === true }}
            >
              <item.icon className="size-5" />
              {item.label}
            </Link>
          ))}
          <Link to="/dashboard" className="sr-only">
            <Home className="size-4" />
          </Link>
        </nav>
      </div>
    </div>
  );
}
