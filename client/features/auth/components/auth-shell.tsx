import Link from "next/link";
import {
  BookOpenIcon,
  MessagesSquareIcon,
  NotebookTextIcon,
  ShieldCheckIcon,
} from "lucide-react";
import { ModeToggle } from "@/components/ui/mode-toggle";

const highlights = [
  {
    icon: MessagesSquareIcon,
    title: "Chat with your documents",
    text: "Cited answers grounded in the sources you upload.",
  },
  {
    icon: NotebookTextIcon,
    title: "Turn notes into learning",
    text: "Flashcards, quizzes, mind maps and reports in one click.",
  },
  {
    icon: ShieldCheckIcon,
    title: "Private by default",
    text: "Your notebooks stay in your own workspace.",
  },
];

type AuthShellProps = {
  title: string;
  description: string;
  children: React.ReactNode;
  footer: React.ReactNode;
};

/** Split-screen layout shared by the login and sign-up pages. */
export function AuthShell({
  title,
  description,
  children,
  footer,
}: AuthShellProps) {
  return (
    <div className="grid min-h-svh lg:grid-cols-[1.05fr_1fr]">
      {/* Brand panel */}
      <aside className="relative hidden overflow-hidden border-r bg-muted/40 lg:flex lg:flex-col lg:justify-between lg:p-12">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(40rem 26rem at 20% 0%, color-mix(in oklch, var(--primary) 22%, transparent), transparent 70%), radial-gradient(30rem 22rem at 100% 100%, color-mix(in oklch, var(--primary) 14%, transparent), transparent 70%)",
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.3] mask-[linear-gradient(to_bottom,black,transparent_80%)]"
          style={{
            backgroundImage:
              "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        <Link
          href="/"
          className="relative flex items-center gap-2.5 font-heading text-lg font-semibold tracking-tight"
        >
          <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <BookOpenIcon className="size-4" />
          </span>
          GyanBookLM
        </Link>

        <div className="relative space-y-10">
          <div className="space-y-4">
            <h2 className="max-w-md font-heading text-4xl font-semibold leading-tight tracking-tight">
              Understand anything you upload.
            </h2>
            <p className="max-w-md text-muted-foreground">
              Ask questions, get answers with citations, and turn your PDFs
              into study material.
            </p>
          </div>

          <ul className="space-y-5">
            {highlights.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex items-start gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border bg-card text-primary">
                  <Icon className="size-5" />
                </span>
                <div>
                  <p className="font-medium">{title}</p>
                  <p className="text-sm text-muted-foreground">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <p className="relative text-xs text-muted-foreground">
          © {new Date().getFullYear()} GyanBookLM
        </p>
      </aside>

      {/* Form panel */}
      <main className="relative flex flex-col px-6 py-6 md:px-10">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 font-heading font-semibold lg:invisible"
          >
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <BookOpenIcon className="size-4" />
            </span>
            GyanBookLM
          </Link>
          <ModeToggle />
        </div>

        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center gap-8 py-10">
          <div className="space-y-2">
            <h1 className="font-heading text-3xl font-semibold tracking-tight">
              {title}
            </h1>
            <p className="text-muted-foreground">{description}</p>
          </div>

          {children}

          <p className="text-center text-sm text-muted-foreground">{footer}</p>
        </div>
      </main>
    </div>
  );
}
