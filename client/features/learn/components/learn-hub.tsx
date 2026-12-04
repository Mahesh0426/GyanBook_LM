"use client";

import { useState } from "react";
import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import {
    ArrowUpRightIcon,
    ClockIcon,
    PlusIcon,
    SparklesIcon,
    Trash2Icon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
    ARTIFACT_TYPE_DESCRIPTIONS,
    ARTIFACT_TYPE_LABELS,
    ARTIFACT_TYPES,
} from "../lib/constants";
import { learnRoutes } from "../lib/routes";
import type { ArtifactType } from "../lib/types";
import { useArtifacts, useDeleteArtifact } from "../hooks/use-artifacts";
import { ARTIFACT_TYPE_ICONS as TYPE_ICONS } from "./artifact-type-icon";
import { ArtifactStatusBadge } from "./artifact-status-badge";
import { GenerateArtifactDialog } from "./generate-artifact-dialog";

type LearnHubProps = {
    workspaceId: string;
};

export function LearnHub({ workspaceId }: LearnHubProps) {
    const [dialogOpen, setDialogOpen] = useState(false);
    const [dialogType, setDialogType] = useState<ArtifactType>("SUMMARY");
    const { data: artifacts = [], isLoading, error } = useArtifacts(workspaceId);
    const deleteArtifact = useDeleteArtifact(workspaceId);

    function openGenerate(type: ArtifactType) {
        setDialogType(type);
        setDialogOpen(true);
    }

    return (
        <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-10 p-6 md:p-10">
            {/* Header */}
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="space-y-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                        <SparklesIcon className="size-3.5" />
                        Learn
                    </span>
                    <h2 className="font-heading text-3xl font-semibold tracking-tight md:text-4xl">
                        Learning tools
                    </h2>
                    <p className="max-w-xl text-muted-foreground">
                        Turn your indexed sources into summaries, flashcards,
                        quizzes, mind maps and reports.
                    </p>
                </div>
                <Button
                    className="rounded-full"
                    onClick={() => openGenerate("SUMMARY")}
                >
                    <PlusIcon />
                    Generate
                </Button>
            </div>

            {/* Tool picker */}
            <section className="space-y-4">
                <h3 className="text-sm font-medium text-muted-foreground">
                    Create something new
                </h3>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {ARTIFACT_TYPES.map((type) => {
                        const Icon = TYPE_ICONS[type];
                        return (
                            <button
                                key={type}
                                type="button"
                                onClick={() => openGenerate(type)}
                                className="group flex items-start gap-4 rounded-2xl border bg-card p-4 text-left transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:bg-primary/5"
                            >
                                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                                    <Icon className="size-5" />
                                </span>
                                <span className="min-w-0">
                                    <span className="block font-heading font-semibold">
                                        {ARTIFACT_TYPE_LABELS[type]}
                                    </span>
                                    <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">
                                        {ARTIFACT_TYPE_DESCRIPTIONS[type]}
                                    </span>
                                </span>
                            </button>
                        );
                    })}
                </div>
            </section>

            {/* Generated */}
            <section className="space-y-4">
                <h3 className="flex items-center gap-2 font-heading text-xl font-semibold">
                    Your library
                    {artifacts.length > 0 ? (
                        <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                            {artifacts.length}
                        </span>
                    ) : null}
                </h3>

                {isLoading ? (
                    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                        <Skeleton className="h-36 rounded-3xl" />
                        <Skeleton className="h-36 rounded-3xl" />
                        <Skeleton className="h-36 rounded-3xl" />
                    </div>
                ) : error ? (
                    <div className="rounded-3xl border border-dashed p-10 text-center text-sm text-muted-foreground">
                        Could not load learning tools.
                    </div>
                ) : artifacts.length === 0 ? (
                    <div className="rounded-3xl border border-dashed bg-muted/20 p-12 text-center">
                        <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                            <SparklesIcon className="size-5" />
                        </div>
                        <p className="font-heading text-lg font-semibold">
                            Nothing generated yet
                        </p>
                        <p className="mx-auto mt-1 max-w-sm text-sm text-muted-foreground">
                            Pick a tool above to create your first summary,
                            quiz or flashcard deck from this notebook.
                        </p>
                    </div>
                ) : (
                    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                        {artifacts.map((artifact) => {
                            const Icon = TYPE_ICONS[artifact.type];
                            return (
                                <div
                                    key={artifact.id}
                                    className="group/card relative flex flex-col gap-4 rounded-3xl border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5"
                                >
                                    <Link
                                        href={learnRoutes.detail(
                                            workspaceId,
                                            artifact.id,
                                        )}
                                        className="absolute inset-0 z-0 rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                        aria-label={`Open ${artifact.title}`}
                                    />

                                    <div className="pointer-events-none relative flex items-start justify-between">
                                        <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                            <Icon className="size-5" />
                                        </span>
                                        <ArtifactStatusBadge
                                            status={artifact.status}
                                        />
                                    </div>

                                    <div className="pointer-events-none relative">
                                        <p className="line-clamp-2 font-heading font-semibold leading-snug">
                                            {artifact.title}
                                        </p>
                                        <p className="mt-1 text-xs text-muted-foreground">
                                            {ARTIFACT_TYPE_LABELS[artifact.type]}
                                        </p>
                                    </div>

                                    <div className="pointer-events-none relative mt-auto flex items-center justify-between text-xs text-muted-foreground">
                                        <span className="flex items-center gap-1.5">
                                            <ClockIcon className="size-3.5" />
                                            {formatDistanceToNow(
                                                new Date(artifact.createdAt),
                                                { addSuffix: true },
                                            )}
                                        </span>
                                        <ArrowUpRightIcon className="size-4 transition-colors group-hover/card:text-primary" />
                                    </div>

                                    <Button
                                        variant="ghost"
                                        size="icon-sm"
                                        className="absolute right-14 top-4 z-10 text-muted-foreground opacity-0 transition-opacity group-hover/card:opacity-100"
                                        onClick={() =>
                                            void deleteArtifact.mutateAsync(
                                                artifact.id,
                                            )
                                        }
                                        disabled={deleteArtifact.isPending}
                                    >
                                        <Trash2Icon />
                                        <span className="sr-only">Delete</span>
                                    </Button>
                                </div>
                            );
                        })}
                    </div>
                )}
            </section>

            <GenerateArtifactDialog
                key={dialogType}
                defaultType={dialogType}
                workspaceId={workspaceId}
                open={dialogOpen}
                onOpenChange={setDialogOpen}
            />
        </div>
    );
}
