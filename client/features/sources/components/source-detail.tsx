"use client";

import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import {
    ArrowLeftIcon,
    CalendarIcon,
    ExternalLinkIcon,
    FileTextIcon,
    LayersIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ApiError } from "@/shared/lib/api";
import { useSource } from "../hooks/use-sources";
import { SOURCE_TYPE_LABELS } from "../lib/constants";
import { sourceRoutes } from "../lib/routes";
import { MarkdownPreview } from "./markdown-preview";
import { SourceStatusBadge } from "./source-status-badge";
import { SourceTypeIcon } from "./source-type-icon";

type SourceDetailProps = {
    workspaceId: string;
    sourceId: string;
};

export function SourceDetail({ workspaceId, sourceId }: SourceDetailProps) {
    const { data: source, isLoading, error } = useSource(workspaceId, sourceId);

    if (isLoading) {
        return (
            <div className="flex flex-1 flex-col gap-4 p-6">
                <Skeleton className="h-8 w-48" />
                <Skeleton className="h-4 w-72" />
                <Skeleton className="h-64 w-full rounded-2xl" />
            </div>
        );
    }

    if (error instanceof ApiError && error.status === 404) {
        return (
            <div className="flex flex-1 flex-col items-center justify-center gap-3 p-6 text-center">
                <p className="font-medium">Source not found</p>
                <Button
                    nativeButton={false}
                    variant="outline"
                    render={
                        <Link href={sourceRoutes.list(workspaceId)} />
                    }
                >
                    Back to library
                </Button>
            </div>
        );
    }

    if (error || !source) {
        return (
            <div className="flex flex-1 flex-col items-center justify-center gap-3 p-6 text-center">
                <p className="font-medium">Could not load source</p>
            </div>
        );
    }

    const metadata = source.metadata ?? {};
    const fileUrl =
        typeof metadata.fileUrl === "string" ? metadata.fileUrl : null;
    const fileName =
        typeof metadata.fileName === "string" ? metadata.fileName : null;
    const chunkCount =
        typeof metadata.chunkCount === "number" ? metadata.chunkCount : null;
    const processingError =
        typeof metadata.processingError === "string"
            ? metadata.processingError
            : null;
    const isProcessing =
        source.status === "PENDING" || source.status === "PROCESSING";

    return (
        <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 p-6 md:p-10">
            <div className="space-y-4">
                <Link
                    href={sourceRoutes.list(workspaceId)}
                    className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                    <ArrowLeftIcon className="size-4" />
                    Source library
                </Link>

                <div className="flex items-start gap-4">
                    <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                        <SourceTypeIcon type={source.type} className="size-6" />
                    </span>
                    <div className="min-w-0 flex-1 space-y-2">
                        <h2 className="font-heading text-2xl font-semibold leading-tight tracking-tight md:text-3xl">
                            {source.title}
                        </h2>
                        <div className="flex flex-wrap items-center gap-2">
                            <SourceStatusBadge status={source.status} />
                            <span className="rounded-full border px-2.5 py-0.5 text-xs text-muted-foreground">
                                {SOURCE_TYPE_LABELS[source.type]}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-[1fr_18rem]">
                {/* Content */}
                <div className="min-w-0 order-2 lg:order-1">
                    {isProcessing ? (
                        <div className="flex flex-col items-center gap-3 rounded-3xl border border-dashed bg-muted/20 p-14 text-center">
                            <div className="size-8 animate-spin rounded-full border-2 border-primary/20 border-t-primary" />
                            <p className="max-w-sm text-sm text-muted-foreground">
                                Processing source: extracting text, chunking
                                and indexing for search…
                            </p>
                        </div>
                    ) : source.status === "FAILED" ? (
                        <div className="rounded-3xl border border-destructive/40 bg-destructive/5 p-6 text-sm">
                            <p className="font-medium text-destructive">
                                Processing failed
                            </p>
                            {processingError ? (
                                <p className="mt-2 text-muted-foreground">
                                    {processingError}
                                </p>
                            ) : null}
                        </div>
                    ) : source.content ? (
                        <div className="rounded-3xl border bg-card p-5 shadow-xs md:p-8">
                            <MarkdownPreview content={source.content} />
                        </div>
                    ) : (
                        <div className="rounded-3xl border border-dashed bg-muted/20 p-14 text-center text-sm text-muted-foreground">
                            No extracted content available for this source.
                        </div>
                    )}
                </div>

                {/* Details panel */}
                <aside className="order-1 space-y-4 lg:order-2">
                    <div className="space-y-4 rounded-3xl border bg-card p-5 text-sm">
                        <p className="font-heading font-semibold">Details</p>
                        <dl className="space-y-3 text-muted-foreground">
                            <div className="flex items-center gap-2.5">
                                <CalendarIcon className="size-4 shrink-0" />
                                <span>
                                    Added{" "}
                                    {formatDistanceToNow(
                                        new Date(source.createdAt),
                                        { addSuffix: true },
                                    )}
                                </span>
                            </div>
                            {chunkCount != null ? (
                                <div className="flex items-center gap-2.5">
                                    <LayersIcon className="size-4 shrink-0" />
                                    <span>{chunkCount} chunks indexed</span>
                                </div>
                            ) : null}
                            {fileName ? (
                                <div className="flex items-center gap-2.5">
                                    <FileTextIcon className="size-4 shrink-0" />
                                    <span className="truncate">{fileName}</span>
                                </div>
                            ) : null}
                        </dl>

                        {source.url ? (
                            <Button
                                nativeButton={false}
                                variant="outline"
                                className="w-full justify-start rounded-full"
                                render={
                                    <a
                                        href={source.url}
                                        target="_blank"
                                        rel="noreferrer"
                                    />
                                }
                            >
                                <ExternalLinkIcon />
                                <span className="truncate">Open original</span>
                            </Button>
                        ) : null}

                        {source.type === "PDF" && fileUrl ? (
                            <Button
                                nativeButton={false}
                                variant="outline"
                                className="w-full justify-start rounded-full"
                                render={
                                    <a
                                        href={fileUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                    />
                                }
                            >
                                <ExternalLinkIcon />
                                Open PDF
                            </Button>
                        ) : null}
                    </div>
                </aside>
            </div>
        </div>
    );
}
