"use client";

import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import { ArrowLeftIcon, ClockIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ApiError } from "@/shared/lib/api";
import { ARTIFACT_TYPE_LABELS } from "../lib/constants";
import { learnRoutes } from "../lib/routes";
import { useArtifact } from "../hooks/use-artifacts";
import { ArtifactContentViewer } from "./artifact-content-viewer";
import { ArtifactStatusBadge } from "./artifact-status-badge";
import { ARTIFACT_TYPE_ICONS } from "./artifact-type-icon";

type ArtifactDetailProps = {
    workspaceId: string;
    artifactId: string;
};

export function ArtifactDetail({
    workspaceId,
    artifactId,
}: ArtifactDetailProps) {
    const { data: artifact, isLoading, error } = useArtifact(
        workspaceId,
        artifactId,
    );

    if (isLoading) {
        return (
            <div className="flex flex-1 flex-col gap-4 p-6">
                <Skeleton className="h-8 w-48" />
                <Skeleton className="h-64 w-full rounded-3xl" />
            </div>
        );
    }

    if (error instanceof ApiError && error.status === 404) {
        return (
            <div className="flex flex-1 flex-col items-center justify-center gap-3 p-6 text-center">
                <p className="font-medium">Learning tool not found</p>
                <Button
                    nativeButton={false}
                    variant="outline"
                    render={<Link href={learnRoutes.hub(workspaceId)} />}
                >
                    Back to Learn
                </Button>
            </div>
        );
    }

    if (error || !artifact) {
        return (
            <div className="flex flex-1 flex-col items-center justify-center gap-3 p-6 text-center">
                <p className="font-medium">Could not load learning tool</p>
            </div>
        );
    }

    const processingError =
        typeof artifact.metadata?.processingError === "string"
            ? artifact.metadata.processingError
            : null;
    const isMindMap = artifact.type === "MINDMAP";
    const isProcessing =
        artifact.status === "PENDING" || artifact.status === "PROCESSING";

    const TypeIcon = ARTIFACT_TYPE_ICONS[artifact.type];

    return (
        <div
            className={`mx-auto flex w-full flex-1 flex-col ${
                isMindMap
                    ? "min-h-0 gap-4 p-4 md:p-6"
                    : "max-w-4xl gap-8 p-6 md:p-10"
            }`}
        >
            <div className="space-y-4">
                <Link
                    href={learnRoutes.hub(workspaceId)}
                    className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                    <ArrowLeftIcon className="size-4" />
                    Learning tools
                </Link>

                <div className="flex items-start gap-4">
                    <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                        <TypeIcon className="size-6" />
                    </span>
                    <div className="min-w-0 flex-1 space-y-2">
                        <h2 className="font-heading text-2xl font-semibold leading-tight tracking-tight md:text-3xl">
                            {artifact.title}
                        </h2>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted-foreground">
                            <ArtifactStatusBadge status={artifact.status} />
                            <span className="rounded-full border px-2.5 py-0.5 text-xs">
                                {ARTIFACT_TYPE_LABELS[artifact.type]}
                            </span>
                            <span className="flex items-center gap-1.5">
                                <ClockIcon className="size-3.5" />
                                Generated{" "}
                                {formatDistanceToNow(
                                    new Date(artifact.createdAt),
                                    { addSuffix: true },
                                )}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {isProcessing ? (
                <div className="flex flex-col items-center gap-3 rounded-3xl border border-dashed bg-muted/20 p-14 text-center">
                    <div className="size-8 animate-spin rounded-full border-2 border-primary/20 border-t-primary" />
                    <p className="text-sm text-muted-foreground">
                        Generating{" "}
                        {ARTIFACT_TYPE_LABELS[artifact.type].toLowerCase()}…
                    </p>
                </div>
            ) : artifact.status === "FAILED" ? (
                <div className="rounded-3xl border border-destructive/40 bg-destructive/5 p-6 text-sm">
                    <p className="font-medium text-destructive">
                        Generation failed
                    </p>
                    {processingError ? (
                        <p className="mt-2 text-muted-foreground">
                            {processingError}
                        </p>
                    ) : null}
                </div>
            ) : isMindMap ? (
                <div className="min-h-0 flex-1 overflow-hidden rounded-3xl border">
                    <ArtifactContentViewer
                        artifact={artifact}
                        workspaceId={workspaceId}
                    />
                </div>
            ) : (
                <div className="rounded-3xl border bg-card p-5 shadow-xs md:p-8">
                    <ArtifactContentViewer
                        artifact={artifact}
                        workspaceId={workspaceId}
                    />
                </div>
            )}
        </div>
    );
}
