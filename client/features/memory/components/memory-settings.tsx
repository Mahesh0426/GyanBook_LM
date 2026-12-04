"use client";

import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import {
  ArrowLeftIcon,
  BookOpenIcon,
  BrainIcon,
  ClockIcon,
  PencilIcon,
  PlusIcon,
  SparklesIcon,
  Trash2Icon,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ModeToggle } from "@/components/ui/mode-toggle";
import { Skeleton } from "@/components/ui/skeleton";
import { workspaceRoutes } from "@/features/workspace/lib/routes";
import {
  useCreateMemory,
  useDeleteMemory,
  useMemories,
  useUpdateMemory,
} from "../hooks/use-memories";
import type { UserMemory } from "../lib/types";
import { MemoryFormDialog } from "./memory-form-dialog";

export function MemorySettings() {
  const { data: memories = [], isLoading, error } = useMemories();
  const createMemory = useCreateMemory();
  const updateMemory = useUpdateMemory();
  const deleteMemory = useDeleteMemory();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingMemory, setEditingMemory] = useState<UserMemory | null>(null);

  function openCreateDialog() {
    setEditingMemory(null);
    setDialogOpen(true);
  }

  function openEditDialog(memory: UserMemory) {
    setEditingMemory(memory);
    setDialogOpen(true);
  }

  async function handleSubmit(values: { memory: string }) {
    if (editingMemory) {
      await updateMemory.mutateAsync({
        memoryId: editingMemory.id,
        input: values,
      });
      return;
    }

    await createMemory.mutateAsync(values);
  }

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

      <header className="sticky top-0 z-20 border-b bg-background/80 backdrop-blur-lg">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between gap-4 px-4 md:px-8">
          <Link
            href={workspaceRoutes.list}
            className="flex items-center gap-2.5 font-heading text-lg font-semibold tracking-tight"
          >
            <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <BookOpenIcon className="size-4" />
            </span>
            GyanBook
          </Link>
          <div className="flex items-center gap-2">
            <Button
              nativeButton={false}
              variant="ghost"
              size="sm"
              render={<Link href={workspaceRoutes.list} />}
            >
              <ArrowLeftIcon />
              Dashboard
            </Button>
            <ModeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-4xl flex-col gap-8 px-4 py-10 md:px-8 md:py-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              <BrainIcon className="size-3.5" />
              Memory
            </span>
            <h1 className="font-heading text-3xl font-semibold tracking-tight md:text-4xl">
              What GyanBook remembers
            </h1>
            <p className="max-w-xl text-muted-foreground">
              GyanBook learns stable facts from your chats and recalls them in
              future conversations. Add, edit or remove anything here.
            </p>
          </div>
          <Button className="rounded-full" onClick={openCreateDialog}>
            <PlusIcon />
            Add memory
          </Button>
        </div>

        <div className="flex items-start gap-3 rounded-2xl border bg-primary/5 p-4 text-sm">
          <SparklesIcon className="mt-0.5 size-4 shrink-0 text-primary" />
          <p className="text-muted-foreground">
            Powered by Mem0. Memories are found with semantic search, so the
            right ones come up when they are relevant to your question.
          </p>
        </div>

        {isLoading ? (
          <div className="space-y-3">
            <Skeleton className="h-28 rounded-3xl" />
            <Skeleton className="h-28 rounded-3xl" />
          </div>
        ) : error ? (
          <div className="rounded-3xl border border-dashed p-10 text-center text-sm text-muted-foreground">
            Could not load memories from Mem0.
          </div>
        ) : memories.length === 0 ? (
          <div className="rounded-3xl border border-dashed bg-muted/20 p-14 text-center">
            <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <BrainIcon className="size-5" />
            </div>
            <p className="font-heading text-lg font-semibold">
              No memories yet
            </p>
            <p className="mx-auto mt-1 max-w-sm text-sm text-muted-foreground">
              Chat for a while and Mem0 will pick up your preferences and
              context, or add a memory yourself.
            </p>
            <Button className="mt-5 rounded-full" onClick={openCreateDialog}>
              <PlusIcon />
              Add memory
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              {memories.length} {memories.length === 1 ? "memory" : "memories"}
            </p>
            {memories.map((memory) => (
              <div
                key={memory.id}
                className="group/card flex items-start gap-4 rounded-3xl border bg-card p-5 transition-all hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <BrainIcon className="size-4" />
                </span>
                <div className="min-w-0 flex-1 space-y-2.5">
                  <p className="text-sm leading-relaxed">{memory.memory}</p>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="secondary">
                      {memory.source === "manual" ? "Manual" : "Learned"}
                    </Badge>
                    {memory.categories?.map((category) => (
                      <Badge key={category} variant="outline">
                        {category}
                      </Badge>
                    ))}
                    <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <ClockIcon className="size-3" />
                      {formatDistanceToNow(new Date(memory.updatedAt), {
                        addSuffix: true,
                      })}
                    </span>
                  </div>
                </div>
                <div className="flex shrink-0 gap-1 opacity-100 transition-opacity md:opacity-0 md:group-hover/card:opacity-100 md:focus-within:opacity-100">
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => openEditDialog(memory)}
                  >
                    <PencilIcon />
                    <span className="sr-only">Edit memory</span>
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => void deleteMemory.mutateAsync(memory.id)}
                    disabled={deleteMemory.isPending}
                  >
                    <Trash2Icon />
                    <span className="sr-only">Delete memory</span>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <MemoryFormDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        memory={editingMemory}
        onSubmit={handleSubmit}
        isPending={createMemory.isPending || updateMemory.isPending}
      />
    </div>
  );
}
