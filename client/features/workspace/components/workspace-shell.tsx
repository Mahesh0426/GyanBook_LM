"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowLeftIcon,
  BookOpenIcon,
  ChevronRightIcon,
  GraduationCapIcon,
  MessageSquareIcon,
  PlusIcon,
  SettingsIcon,
} from "lucide-react";
import { learnRoutes } from "@/features/learn/lib/routes";
import { SignOutButton } from "@/features/auth/components/sign-out-button";
import {
  AddSourceDialog,
  SourceSidebarList,
  sourceRoutes,
} from "@/features/sources";
import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { workspaceRoutes } from "../lib/routes";
import type { Workspace } from "../lib/types";
import { WorkspaceHeaderActions } from "./workspace-header-actions";

type WorkspaceShellProps = {
  workspace: Workspace;
  children: React.ReactNode;
};

export function WorkspaceShell({ workspace, children }: WorkspaceShellProps) {
  const pathname = usePathname();
  const [addSourceOpen, setAddSourceOpen] = useState(false);

  const sourcesPath = sourceRoutes.list(workspace.id);
  const learnPath = learnRoutes.hub(workspace.id);
  const isSourcesActive = pathname.startsWith(sourcesPath);
  const isLearnActive = pathname.startsWith(learnPath);
  const isChatActive =
    !isSourcesActive && !isLearnActive && !pathname.includes("/settings");
  const isSettingsActive = pathname.includes("/settings");

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="gap-4 p-4">
          <Link
            href={workspaceRoutes.list}
            className="flex items-center gap-2 font-heading font-semibold tracking-tight"
          >
            <span className="flex size-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <BookOpenIcon className="size-3.5" />
            </span>
            GyanBook
          </Link>
          <div className="flex items-center gap-3 rounded-2xl border bg-linear-to-br from-primary/10 to-transparent p-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border bg-card text-2xl shadow-xs">
              {workspace.icon ?? "📚"}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">
                {workspace.title}
              </p>
              <p className="truncate text-xs text-muted-foreground">
                {workspace.description || "Notebook"}
              </p>
            </div>
          </div>
        </SidebarHeader>

        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Workspace</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton
                    isActive={isChatActive}
                    render={
                      <Link href={workspaceRoutes.detail(workspace.id)} />
                    }
                  >
                    <MessageSquareIcon />
                    <span>Chat</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton
                    isActive={isLearnActive}
                    render={<Link href={learnPath} />}
                  >
                    <GraduationCapIcon />
                    <span>Learn</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton
                    isActive={isSourcesActive}
                    render={<Link href={sourcesPath} />}
                  >
                    <BookOpenIcon />
                    <span>Sources</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton
                    isActive={isSettingsActive}
                    render={
                      <Link href={workspaceRoutes.settings(workspace.id)} />
                    }
                  >
                    <SettingsIcon />
                    <span>Settings</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>

          <SourceSidebarList
            workspaceId={workspace.id}
            onAddSource={() => setAddSourceOpen(true)}
          />
        </SidebarContent>

        <SidebarFooter className="border-t border-sidebar-border p-3">
          <Button
            nativeButton={false}
            variant="ghost"
            className="w-full justify-start"
            render={<Link href={workspaceRoutes.list} />}
          >
            <ArrowLeftIcon />
            All workspaces
          </Button>
        </SidebarFooter>

        <SidebarRail />
      </Sidebar>

      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-14 items-center gap-3 border-b bg-background/80 px-4 backdrop-blur-md">
          <SidebarTrigger />
          <nav className="flex min-w-0 flex-1 items-center gap-1.5 text-sm">
            <Link
              href={workspaceRoutes.list}
              className="hidden text-muted-foreground transition-colors hover:text-foreground sm:inline"
            >
              Notebooks
            </Link>
            <ChevronRightIcon className="hidden size-3.5 text-muted-foreground sm:block" />
            <h1 className="truncate font-heading font-semibold">
              {workspace.title}
            </h1>
          </nav>
          <Button
            size="sm"
            className="rounded-full"
            onClick={() => setAddSourceOpen(true)}
          >
            <PlusIcon />
            Add source
          </Button>
          <WorkspaceHeaderActions workspace={workspace} />
          <SignOutButton />
        </header>

        <main className="flex min-h-0 flex-1 flex-col">{children}</main>
      </SidebarInset>

      <AddSourceDialog
        workspaceId={workspace.id}
        open={addSourceOpen}
        onOpenChange={setAddSourceOpen}
      />
    </SidebarProvider>
  );
}
