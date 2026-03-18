import { ArrowRight, CheckCircle2, Layers3, LineChart, Users2 } from "lucide-react";
import { Link } from "react-router-dom";
import { BrandMark } from "@/components/shared/brand-mark";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const highlights = [
  {
    icon: Users2,
    title: "Client relationships in one place",
    description: "Track client records, ownership, status, and context without bouncing across spreadsheets.",
  },
  {
    icon: Layers3,
    title: "Task workflows that stay connected",
    description: "Keep delivery work linked to client accounts so priorities and deadlines stay visible.",
  },
  {
    icon: LineChart,
    title: "Operational clarity for growing teams",
    description: "See recent activity, upcoming work, and team movement in a clean modern dashboard.",
  },
];

const reasons = [
  "Designed for small businesses that need structure without enterprise complexity.",
  "Keeps clients, tasks, team activity, and dashboard summaries aligned in one workspace.",
  "Built with scalable full-stack architecture that feels believable in a portfolio and in production.",
];

export function LandingPage() {
  return (
    <div className="min-h-screen">
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-6 md:px-6">
        <BrandMark />
        <div className="flex items-center gap-3">
          <Button asChild variant="ghost">
            <Link to="/login">Log In</Link>
          </Button>
          <Button asChild>
            <Link to="/register">Get Started</Link>
          </Button>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-7xl flex-col gap-28 px-4 pb-24 pt-8 md:px-6 md:pt-10">
        <section className="grid items-center gap-16 lg:grid-cols-[1.02fr_0.98fr]">
          <div className="space-y-9">
            <div className="inline-flex rounded-full border border-slate-200 bg-white/90 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500 shadow-[0_10px_28px_rgba(15,23,42,0.06)]">
              ClientFlow / Client Management Platform
            </div>
            <div className="space-y-6">
              <h1 className="max-w-4xl text-5xl font-semibold tracking-[-0.075em] text-slate-950 md:text-7xl">
                Manage clients, tasks, team activity, and performance in one modern workspace.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-600 md:text-[1.15rem]">
                ClientFlow gives small businesses a polished SaaS-style dashboard to organize client relationships, track work,
                and keep operations clear without unnecessary complexity.
              </p>
            </div>
            <div className="flex flex-wrap gap-3.5">
              <Button asChild size="lg">
                <Link to="/register">
                  Start Your Workspace
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/login">View Demo Login</Link>
              </Button>
              <Button asChild variant="ghost" size="lg">
                <Link to="/login">Explore Demo App</Link>
              </Button>
            </div>
            <p className="max-w-2xl text-sm leading-7 text-slate-500">
              Use the demo login from the README or sign in with an existing workspace account to explore the protected product.
            </p>
            <div className="grid gap-4 sm:grid-cols-3">
              <Card>
                <CardContent className="space-y-3.5 p-6 pb-7 pt-8">
                  <p className="text-3xl font-semibold tracking-[-0.05em] text-slate-950">360</p>
                  <p className="text-sm leading-6 text-slate-500">Client, task, and activity visibility in one product shell.</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="space-y-3.5 p-6 pb-7 pt-8">
                  <p className="text-3xl font-semibold tracking-[-0.05em] text-slate-950">6</p>
                  <p className="text-sm leading-6 text-slate-500">Core workspace areas aligned under one clean navigation model.</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="space-y-3.5 p-6 pb-7 pt-8">
                  <p className="text-3xl font-semibold tracking-[-0.05em] text-slate-950">1</p>
                  <p className="text-sm leading-6 text-slate-500">Cohesive SaaS-style workflow for growing service businesses.</p>
                </CardContent>
              </Card>
            </div>
          </div>

          <Card className="surface-panel overflow-hidden border-slate-200/80">
            <CardHeader className="border-b border-slate-100 bg-white/70">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Workspace Preview</CardTitle>
                  <CardDescription>Dashboard, client pipeline, and activity designed as one cohesive experience.</CardDescription>
                </div>
                <div className="flex gap-2">
                  <span className="h-3 w-3 rounded-full bg-rose-300" />
                  <span className="h-3 w-3 rounded-full bg-amber-300" />
                  <span className="h-3 w-3 rounded-full bg-emerald-300" />
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6 p-6 md:p-7">
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-[24px] bg-[linear-gradient(135deg,#0f172a,#172554)] px-4 pb-6 pt-7 text-white shadow-[0_18px_40px_rgba(15,23,42,0.22)]">
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-300">Total Clients</p>
                  <p className="mt-3 text-3xl font-semibold">124</p>
                </div>
                <div className="rounded-[24px] border border-slate-200 bg-white px-4 pb-6 pt-7">
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Pending Tasks</p>
                  <p className="mt-3 text-3xl font-semibold text-slate-900">18</p>
                </div>
                <div className="rounded-[24px] border border-blue-100 bg-blue-50/80 px-4 pb-6 pt-7">
                  <p className="text-xs uppercase tracking-[0.18em] text-blue-500">Recent Activity</p>
                  <p className="mt-3 text-3xl font-semibold text-slate-900">9</p>
                </div>
              </div>
              <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
                <div className="rounded-[28px] border border-slate-200 bg-white px-5 pb-6 pt-7">
                  <div className="mb-5 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">Tasks By Status</p>
                      <p className="text-xs text-slate-500">Readable operational summaries for small teams.</p>
                    </div>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-500">Live Workspace</span>
                  </div>
                  <div className="flex h-40 items-end gap-3">
                    <div className="w-full rounded-t-[18px] bg-slate-300" style={{ height: "42%" }} />
                    <div className="w-full rounded-t-[18px] bg-blue-500" style={{ height: "68%" }} />
                    <div className="w-full rounded-t-[18px] bg-emerald-500" style={{ height: "55%" }} />
                    <div className="w-full rounded-t-[18px] bg-rose-400" style={{ height: "24%" }} />
                  </div>
                </div>
                <div className="space-y-4.5 rounded-[28px] border border-slate-200 bg-white px-5 pb-6 pt-7">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Recent Activity</p>
                    <p className="text-xs text-slate-500">A product that feels alive and accountable.</p>
                  </div>
                  {[
                    "Updated Greenfield Partners task status",
                    "Added a new VIP client record",
                    "Changed a staff role to admin",
                  ].map((item) => (
                    <div key={item} className="rounded-[20px] border border-slate-200/80 bg-slate-50/75 px-4 py-3 text-sm text-slate-600">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="space-y-9">
          <div className="max-w-2xl space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">Feature Highlights</p>
            <h2 className="text-3xl font-semibold tracking-[-0.05em] text-slate-950 md:text-4xl">
              Built to make client operations feel calm, organized, and premium.
            </h2>
            <p className="text-base leading-7 text-slate-600">
              The product combines client management, team visibility, task execution, and activity tracking into one believable SaaS experience.
            </p>
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            {highlights.map((highlight) => {
              const Icon = highlight.icon;
              return (
                <Card key={highlight.title}>
                  <CardContent className="space-y-4.5 p-6 pb-7 pt-8 md:p-7 md:pb-8 md:pt-9">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#0f172a,#1e3a8a)] text-white shadow-[0_14px_30px_rgba(30,58,138,0.22)]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-xl font-semibold text-slate-900">{highlight.title}</h3>
                      <p className="text-sm leading-6 text-slate-500">{highlight.description}</p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <Card className="overflow-hidden bg-[linear-gradient(135deg,#0f172a_0%,#172554_100%)] text-white">
            <CardContent className="space-y-5 p-8 pt-9">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-300">Why ClientFlow</p>
              <h2 className="text-3xl font-semibold tracking-[-0.05em]">One modern dashboard for service businesses that outgrow scattered tools.</h2>
              <p className="text-sm leading-7 text-slate-300">
                ClientFlow is shaped for agencies, consultancies, and small teams that want operational clarity without a bulky enterprise stack.
              </p>
            </CardContent>
          </Card>
          <div className="grid gap-4">
            {reasons.map((reason) => (
              <Card key={reason}>
                <CardContent className="flex gap-4 p-6 pb-7 pt-7">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
                  <p className="text-sm leading-7 text-slate-600">{reason}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200/80 bg-white/70">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-10 text-sm text-slate-500 md:flex-row md:items-center md:justify-between md:px-6">
          <BrandMark />
          <div className="flex flex-wrap gap-4">
            <Link className="transition hover:text-slate-900" to="/login">
              Login
            </Link>
            <Link className="transition hover:text-slate-900" to="/register">
              Register
            </Link>
            <Link className="transition hover:text-slate-900" to="/dashboard">
              Demo App
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
