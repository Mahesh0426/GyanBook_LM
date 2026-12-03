import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  BrainCircuit,
  FileText,
  Layers,
  ListChecks,
  MessagesSquare,
  Network,
  NotebookText,
  ShieldCheck,
  Sparkles,
  Upload,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "@/components/ui/mode-toggle";
import { authRoutes, getSession } from "@/features/auth";

const studyTools = [
  {
    icon: NotebookText,
    title: "Summaries",
    text: "A structured overview of everything you've uploaded, in seconds.",
  },
  {
    icon: Layers,
    title: "Flashcards",
    text: "Flip cards built from your material for active recall.",
  },
  {
    icon: ListChecks,
    title: "Quizzes",
    text: "Multiple-choice questions with explanations for every answer.",
  },
  {
    icon: Network,
    title: "Mind maps",
    text: "See how concepts connect on a visual map you can explore.",
  },
  {
    icon: FileText,
    title: "AI reports",
    text: "Long-form, sectioned reports ready to read or share.",
  },
  {
    icon: BrainCircuit,
    title: "Memory",
    text: "Tell it how you like to learn and it remembers next time.",
  },
];

const steps = [
  {
    icon: Upload,
    title: "Add your sources",
    text: "Drop in PDFs and build a workspace around a topic, course or project.",
  },
  {
    icon: MessagesSquare,
    title: "Ask anything",
    text: "Chat with your documents. Answers come with citations back to the page.",
  },
  {
    icon: Sparkles,
    title: "Turn it into learning",
    text: "Generate flashcards, quizzes, mind maps and reports with one click.",
  },
];

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2">
      <span className="flex size-8 items-center justify-center rounded-xl bg-primary text-primary-foreground">
        <BookOpen className="size-4" />
      </span>
      <span className="font-heading text-lg font-semibold tracking-tight">
        GyanBookLM
      </span>
    </Link>
  );
}

/** Real screenshot of the workspace inside a browser-style frame. */
function ProductPreview() {
  return (
    <div className="relative mx-auto w-full max-w-5xl">
      <div
        aria-hidden
        className="absolute -inset-x-6 -bottom-8 -top-4 -z-10 rounded-[3rem] bg-primary/20 blur-3xl"
      />
      <div className="rounded-3xl border bg-card/80 p-2 shadow-2xl shadow-primary/10 backdrop-blur">
        <div className="overflow-hidden rounded-2xl border bg-background">
          <div className="flex items-center gap-1.5 border-b px-4 py-3">
            <span className="size-2.5 rounded-full bg-destructive/60" />
            <span className="size-2.5 rounded-full bg-chart-1" />
            <span className="size-2.5 rounded-full bg-chart-3" />
          </div>
          <Image
            src="/app-preview.png"
            alt="GyanBookLM workspace with sidebar, sources list and chat with your sources"
            width={3024}
            height={1264}
            priority
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="h-auto w-full"
          />
        </div>
      </div>
    </div>
  );
}

export default async function HomePage() {
  const session = await getSession();

  if (session) {
    redirect(authRoutes.dashboard);
  }

  return (
    <div className="relative min-h-svh overflow-x-clip bg-background font-sans">
      {/* Background glow + grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[40rem]"
        style={{
          background:
            "radial-gradient(60rem 28rem at 50% -10%, color-mix(in oklch, var(--primary) 28%, transparent), transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[40rem] opacity-[0.35] [mask-image:linear-gradient(to_bottom,black,transparent)]"
        style={{
          backgroundImage:
            "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Nav */}
      <header className="sticky top-0 z-40 border-b bg-background/70 backdrop-blur-lg">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Logo />
          <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
            <a href="#how" className="transition-colors hover:text-foreground">
              How it works
            </a>
            <a href="#tools" className="transition-colors hover:text-foreground">
              Study tools
            </a>
            <a href="#trust" className="transition-colors hover:text-foreground">
              Why trust it
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <ModeToggle />
            <Button
              variant="ghost"
              nativeButton={false}
              render={<Link href={authRoutes.login} />}
              className="hidden sm:inline-flex"
            >
              Sign in
            </Button>
            <Button nativeButton={false} render={<Link href={authRoutes.login} />}>
              Get started
            </Button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-6 pb-20 pt-20 text-center md:pt-28">
          <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border bg-card/70 px-3.5 py-1.5 text-xs text-muted-foreground backdrop-blur">
            <Sparkles className="size-3.5 text-primary" />
            Your documents, now a study partner
          </div>
          <h1 className="mx-auto max-w-3xl font-heading text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">
            Understand anything you{" "}
            <span className="relative whitespace-nowrap">
              <span className="relative z-10">upload.</span>
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-1 -z-0 h-3 rounded-full bg-primary/60 md:bottom-2 md:h-5"
              />
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            GyanBookLM turns your PDFs into a conversation. Ask questions, get
            answers grounded in your sources, then turn them into flashcards,
            quizzes and mind maps.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              size="lg"
              className="h-11 px-6 text-base"
              nativeButton={false}
              render={<Link href={authRoutes.login} />}
            >
              Start for free
              <ArrowRight className="ml-1 size-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-11 px-6 text-base"
              nativeButton={false}
              render={<a href="#how" />}
            >
              See how it works
            </Button>
          </div>
          <div className="mt-16">
            <ProductPreview />
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-3 text-sm font-medium text-primary-foreground dark:text-primary">
              How it works
            </p>
            <h2 className="font-heading text-3xl font-semibold tracking-tight md:text-5xl">
              From a pile of PDFs to real understanding
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <div
                key={title}
                className="group relative rounded-3xl border bg-card p-7 transition-colors hover:border-primary/60"
              >
                <span className="absolute right-6 top-5 font-heading text-5xl font-semibold text-muted-foreground/15">
                  {i + 1}
                </span>
                <span className="mb-5 flex size-11 items-center justify-center rounded-2xl bg-primary/20 text-primary-foreground dark:text-primary">
                  <Icon className="size-5" />
                </span>
                <h3 className="font-heading text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Study tools */}
        <section id="tools" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-3 text-sm font-medium text-primary-foreground dark:text-primary">
              Study tools
            </p>
            <h2 className="font-heading text-3xl font-semibold tracking-tight md:text-5xl">
              One workspace, every way to learn
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {studyTools.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="rounded-2xl border bg-card p-6 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/10"
              >
                <Icon className="mb-4 size-6 text-primary-foreground dark:text-primary" />
                <h3 className="font-heading text-lg font-semibold">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Trust */}
        <section id="trust" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20">
          <div className="grid items-center gap-10 rounded-[2rem] border bg-card p-8 md:grid-cols-2 md:p-14">
            <div>
              <ShieldCheck className="mb-5 size-9 text-primary-foreground dark:text-primary" />
              <h2 className="font-heading text-3xl font-semibold tracking-tight md:text-4xl">
                Answers you can check
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Every response is grounded in the documents you provide and
                points back to where it came from, so you spend less time
                guessing and more time learning.
              </p>
            </div>
            <ul className="space-y-3 text-sm">
              {[
                "Cited answers linked to the source page",
                "Private workspaces, one per topic",
                "Works with the PDFs you already have",
                "Light and dark mode, on any device",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 rounded-xl border bg-background px-4 py-3"
                >
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-6xl px-6 pb-24 pt-10">
          <div className="relative overflow-hidden rounded-[2rem] bg-primary px-6 py-16 text-center text-primary-foreground md:py-20">
            <div
              aria-hidden
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 20% 20%, white, transparent 40%), radial-gradient(circle at 85% 90%, white, transparent 35%)",
              }}
            />
            <div className="relative">
              <h2 className="mx-auto max-w-2xl font-heading text-3xl font-semibold tracking-tight md:text-5xl">
                Ready to learn from your own documents?
              </h2>
              <p className="mx-auto mt-4 max-w-md opacity-80">
                Create a workspace, upload a PDF and ask your first question in
                under a minute.
              </p>
              <Button
                size="lg"
                className="mt-8 h-11 bg-foreground px-6 text-base text-background hover:bg-foreground/90"
                nativeButton={false}
                render={<Link href={authRoutes.login} />}
              >
                Get started
                <ArrowRight className="ml-1 size-4" />
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted-foreground sm:flex-row">
          <Logo />
          <p>© {new Date().getFullYear()} GyanBookLM. Chat with your documents.</p>
        </div>
      </footer>
    </div>
  );
}
