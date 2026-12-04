"use client";

import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import { MoreHorizontalIcon, PencilIcon, Trash2Icon } from "lucide-react";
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

type WorkspaceRowProps = {
  workspace: Workspace;
  onEdit: (workspace: Workspace) => void;
  onDelete: (workspace: Workspace) => void;
};

export function WorkspaceRow({ workspace, onEdit, onDelete }: WorkspaceRowProps) {
  const gradient = getWorkspaceGradient(workspace.id);

  return (
    <div className="group/row relative flex items-center gap-4 p-4 transition-colors hover:bg-accent/40">
      <Link
        href={workspaceRoutes.detail(workspace.id)}
        className="absolute inset-0 z-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
        aria-label={`Open ${workspace.title}`}
      />

      <span
        className={cn(
          "pointer-events-none relative flex size-11 shrink-0 items-center justify-center rounded-xl bg-linear-to-br text-xl",
          gradient,
        )}
      >
        {workspace.icon ?? "📚"}
      </span>

      <div className="pointer-events-none relative min-w-0 flex-1">
        <p className="truncate font-heading text-sm font-semibold">
          {workspace.title}
        </p>
        <p className="truncate text-sm text-muted-foreground">
          {workspace.description || "No description yet"}
        </p>
      </div>

      <p className="pointer-events-none relative hidden text-xs text-muted-foreground sm:block">
        {formatDistanceToNow(new Date(workspace.updatedAt), {
          addSuffix: true,
        })}
      </p>

      <div
        className="relative z-10"
        onClick={(event) => event.stopPropagation()}
        onKeyDown={(event) => event.stopPropagation()}
      >
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                variant="ghost"
                size="icon-sm"
                className="size-8 text-muted-foreground"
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
  );
}
