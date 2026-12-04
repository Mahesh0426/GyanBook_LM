"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BookOpenIcon,
  BrainIcon,
  LayoutGridIcon,
  ListIcon,
  PlusIcon,
  SearchIcon,
} from "lucide-react";
import { ModeToggle } from "@/components/ui/mode-toggle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import { Skeleton } from "@/components/ui/skeleton";
import { SignOutButton } from "@/features/auth/components/sign-out-button";
import { memoryRoutes } from "@/features/memory";
import { ApiError } from "@/shared/lib/api";
import { useDebouncedValue } from "@/shared/hooks/use-debounced-value";
import {
  useCreateWorkspace,
  useDeleteWorkspace,
  useUpdateWorkspace,
  useWorkspaces,
} from "../hooks/use-workspaces";
import { workspaceRoutes } from "../lib/routes";
import type { Workspace } from "../lib/types";
import { CreateWorkspaceCard } from "./create-workspace-card";
import { DeleteWorkspaceDialog } from "./delete-workspace-dialog";
import { WorkspaceCard } from "./workspace-card";
import { WorkspaceRow } from "./workspace-row";
import { cn } from "@/lib/utils";
import { WorkspaceFormDialog } from "./workspace-form-dialog";

type DashboardHomeProps = {
  userName?: string | null;
};

export function DashboardHome({ userName }: DashboardHomeProps) {
  const router = useRouter();
  const { data: workspaces, isLoading, error } = useWorkspaces();
  const createWorkspace = useCreateWorkspace();
  const [search, setSearch] = useState("");
  const [view, setView] = useState<"grid" | "list">("grid");
  const debouncedSearch = useDebouncedValue(search, 200);

  const [createOpen, setCreateOpen] = useState(false);
  const [editingWorkspace, setEditingWorkspace] = useState<Workspace | null>(
    null,
  );
  const [deletingWorkspace, setDeletingWorkspace] = useState<Workspace | null>(
    null,
  );

  const updateWorkspace = useUpdateWorkspace(editingWorkspace?.id ?? "");
  const deleteWorkspace = useDeleteWorkspace();

  const filteredWorkspaces = useMemo(() => {
    if (!workspaces) {
      return [];
    }

    const query = debouncedSearch.trim().toLowerCase();
    if (!query) {
      return workspaces;
    }

    return workspaces.filter((workspace) => {
      const haystack = [workspace.title, workspace.description ?? ""]
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    });
  }, [workspaces, debouncedSearch]);

  const greeting = userName?.split(" ")[0] ?? "there";

  const initial = greeting.charAt(0).toUpperCase();

  const noResults =
    !isLoading &&
    !error &&
    workspaces &&
    workspaces.length > 0 &&
    filteredWorkspaces.length === 0;

  return (
    <div className="relative min-h-svh overflow-x-clip bg-background">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-96"
        style={{
          background:
            "radial-gradient(48rem 20rem at 50% -6%, color-mix(in oklch, var(--primary) 14%, transparent), transparent 70%)",
        }}
      />
      {/* Top navigation */}
      <header className="sticky top-0 z-30 border-b bg-background/80 backdrop-blur-lg">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-4 md:px-8">
          <Link
            href={workspaceRoutes.list}
            className="flex items-center gap-2.5 font-heading text-lg font-semibold tracking-tight"
          >
            <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <BookOpenIcon className="size-4" />
            </span>
            GyanBook
          </Link>

          <nav className="hidden items-center gap-1 text-sm md:flex">
            <span className="rounded-lg bg-accent px-3 py-1.5 font-medium">
              Notebooks
            </span>
            <Link
              href={memoryRoutes.settings}
              className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            >
              <BrainIcon className="size-4" />
              Memory
            </Link>
          </nav>

          <div className="relative ml-auto hidden w-full max-w-sm lg:block">
            <SearchIcon className="absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search notebooks..."
              className="h-10 rounded-full bg-card pl-10"
            />
          </div>

          <div className="ml-auto flex items-center gap-2 lg:ml-0">
            <Button
              onClick={() => setCreateOpen(true)}
              className="h-9 gap-1.5 rounded-full px-4"
            >
              <PlusIcon />
              <span className="hidden sm:inline">New notebook</span>
              <span className="sm:hidden">New</span>
            </Button>
            <ModeToggle />
            <span
              title={userName ?? "You"}
              className="hidden size-9 items-center justify-center rounded-full bg-primary/15 text-sm font-semibold text-primary sm:flex"
            >
              {initial}
            </span>
            <SignOutButton />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-10 md:px-8 md:py-14">
        <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">
              Welcome back, {greeting}
            </p>
            <h1 className="font-heading text-4xl font-semibold tracking-tight md:text-5xl">
              Your notebooks
            </h1>
            <p className="max-w-lg text-muted-foreground">
              {workspaces?.length
                ? `${workspaces.length} notebook${workspaces.length === 1 ? "" : "s"}. Pick up where you left off.`
                : "Create your first notebook to get started."}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative flex-1 sm:hidden">
              <SearchIcon className="absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search..."
                className="h-10 rounded-full bg-card pl-10"
              />
            </div>
            <div className="flex rounded-full border bg-card p-0.5">
              {(
                [
                  ["grid", LayoutGridIcon, "Grid view"],
                  ["list", ListIcon, "List view"],
                ] as const
              ).map(([mode, Icon, label]) => (
                <button
                  key={mode}
                  type="button"
                  aria-label={label}
                  aria-pressed={view === mode}
                  onClick={() => setView(mode)}
                  className={cn(
                    "flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors",
                    view === mode && "bg-primary text-primary-foreground",
                  )}
                >
                  <Icon className="size-4" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {isLoading ? (
          <div
            className={cn(
              "grid gap-6",
              view === "grid" ? "sm:grid-cols-2 lg:grid-cols-3" : "grid-cols-1",
            )}
          >
            {Array.from({ length: 6 }).map((_, index) => (
              <Skeleton
                key={index}
                className={cn("rounded-3xl", view === "grid" ? "h-72" : "h-20")}
              />
            ))}
          </div>
        ) : error ? (
          <Empty className="rounded-3xl border bg-card">
            <EmptyHeader>
              <EmptyTitle>Could not load notebooks</EmptyTitle>
              <EmptyDescription>
                {error instanceof ApiError
                  ? error.message
                  : "Please try again in a moment."}
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : view === "grid" ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <CreateWorkspaceCard onClick={() => setCreateOpen(true)} />
            {filteredWorkspaces.map((workspace, index) => (
              <WorkspaceCard
                key={workspace.id}
                index={index}
                workspace={workspace}
                onEdit={setEditingWorkspace}
                onDelete={setDeletingWorkspace}
              />
            ))}
          </div>
        ) : (
          <div className="divide-y overflow-hidden rounded-3xl border bg-card">
            {filteredWorkspaces.map((workspace) => (
              <WorkspaceRow
                key={workspace.id}
                workspace={workspace}
                onEdit={setEditingWorkspace}
                onDelete={setDeletingWorkspace}
              />
            ))}
            {filteredWorkspaces.length === 0 && !noResults ? (
              <button
                type="button"
                onClick={() => setCreateOpen(true)}
                className="flex w-full items-center justify-center gap-2 p-8 text-sm text-primary hover:bg-primary/5"
              >
                <PlusIcon className="size-4" />
                Create your first notebook
              </button>
            ) : null}
          </div>
        )}

        {noResults ? (
          <Empty className="mt-6 rounded-3xl border bg-card">
            <EmptyHeader>
              <EmptyTitle>No notebooks found</EmptyTitle>
              <EmptyDescription>
                Try a different search term or create a new notebook.
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button onClick={() => setSearch("")}>Clear search</Button>
            </EmptyContent>
          </Empty>
        ) : null}
      </main>

      <WorkspaceFormDialog
        open={createOpen}
        onOpenChange={setCreateOpen}
        isPending={createWorkspace.isPending}
        onSubmit={async (values) => {
          const workspace = await createWorkspace.mutateAsync(values);
          router.push(workspaceRoutes.detail(workspace.id));
        }}
      />

      <WorkspaceFormDialog
        open={Boolean(editingWorkspace)}
        onOpenChange={(open) => {
          if (!open) {
            setEditingWorkspace(null);
          }
        }}
        workspace={editingWorkspace}
        isPending={updateWorkspace.isPending}
        onSubmit={async (values) => {
          await updateWorkspace.mutateAsync(values);
          setEditingWorkspace(null);
        }}
      />

      <DeleteWorkspaceDialog
        workspace={deletingWorkspace}
        open={Boolean(deletingWorkspace)}
        onOpenChange={(open) => {
          if (!open) {
            setDeletingWorkspace(null);
          }
        }}
        isPending={deleteWorkspace.isPending}
        onConfirm={async () => {
          if (!deletingWorkspace) {
            return;
          }

          await deleteWorkspace.mutateAsync(deletingWorkspace.id);
          setDeletingWorkspace(null);
        }}
      />
    </div>
  );
}
