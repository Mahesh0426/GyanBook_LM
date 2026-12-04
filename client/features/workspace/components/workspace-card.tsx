"use client";

import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import {
  ArrowUpRightIcon,
  MoreHorizontalIcon,
  PencilIcon,
  Trash2Icon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { getWorkspaceGradient } from "../lib/workspace-gradients";
import { workspaceRoutes } from "../lib/routes";
import type { Workspace } from "../lib/types";

type WorkspaceCardProps = {
  workspace: Workspace;
  onEdit: (workspace: Workspace) => void;
  onDelete: (workspace: Workspace) => void;
  index?: number;
  className?: string;
};

export function WorkspaceCard({
  workspace,
  onEdit,
  onDelete,
  index = 0,
  className,
}: WorkspaceCardProps) {
  const gradient = getWorkspaceGradient(workspace.id);

  return (
    <article
      style={{ animationDelay: `${Math.min(index, 8) * 60}ms` }}
      className={cn(
        "animate-in fade-in slide-in-from-bottom-2 fill-mode-backwards duration-500 group/card relative flex min-h-72 flex-col overflow-hidden rounded-3xl border bg-card transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5",
        className,
      )}
    >
      <Link
        href={workspaceRoutes.detail(workspace.id)}
        className="absolute inset-0 z-0 rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        aria-label={`Open ${workspace.title}`}
      />

      {/* Cover */}
      <div
        className={cn(
          "pointer-events-none relative flex h-36 items-center justify-center bg-linear-to-br",
          gradient,
        )}
      >
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.35] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
          style={{
            backgroundImage:
              "radial-gradient(var(--foreground) 1px, transparent 1px)",
            backgroundSize: "16px 16px",
          }}
        />
        <span className="relative text-6xl drop-shadow-sm transition-transform duration-300 group-hover/card:scale-110">
          {workspace.icon ?? "📚"}
        </span>

        <div
          className="pointer-events-auto absolute top-3 right-3 z-10"
          onClick={(event) => event.stopPropagation()}
          onKeyDown={(event) => event.stopPropagation()}
        >
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon-sm"
                  className="size-8 bg-background/70 text-foreground backdrop-blur hover:bg-background"
                />
              }
            >
              <MoreHorizontalIcon />
              <span className="sr-only">Open menu</span>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onEdit(workspace)}>
                <PencilIcon />
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem
                variant="destructive"
                onClick={() => onDelete(workspace)}
              >
                <Trash2Icon />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Body */}
      <div className="pointer-events-none relative flex flex-1 flex-col p-6">
        <h3 className="line-clamp-1 font-heading text-xl font-semibold tracking-tight">
          {workspace.title}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {workspace.description || "No description yet"}
        </p>
        <div className="mt-auto flex items-center justify-between pt-5 text-xs text-muted-foreground">
          <span>
            Updated{" "}
            {formatDistanceToNow(new Date(workspace.updatedAt), {
              addSuffix: true,
            })}
          </span>
          <span className="flex size-8 items-center justify-center rounded-full border bg-background transition-colors group-hover/card:border-primary group-hover/card:bg-primary group-hover/card:text-primary-foreground">
            <ArrowUpRightIcon className="size-4" />
          </span>
        </div>
      </div>
    </article>
  );
}
