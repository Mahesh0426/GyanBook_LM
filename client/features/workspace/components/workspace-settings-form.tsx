"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangleIcon, SettingsIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
    CHAT_MODEL_LABELS,
    CHAT_MODELS,
    type ChatModelId,
} from "@/features/chat/stores/chat-preferences";
import {
    useDeleteWorkspace,
    useUpdateWorkspace,
} from "../hooks/use-workspaces";
import type { Workspace } from "../lib/types";
import { workspaceRoutes } from "../lib/routes";
import { DeleteWorkspaceDialog } from "./delete-workspace-dialog";

type WorkspaceSettingsFormProps = {
    workspace: Workspace;
};

export function WorkspaceSettingsForm({ workspace }: WorkspaceSettingsFormProps) {
    const router = useRouter();
    const updateWorkspace = useUpdateWorkspace(workspace.id);
    const deleteWorkspace = useDeleteWorkspace();
    const [deleteOpen, setDeleteOpen] = useState(false);
    const [title, setTitle] = useState(workspace.title);
    const [description, setDescription] = useState(workspace.description ?? "");
    const [icon, setIcon] = useState(workspace.icon ?? "");
    const [defaultModel, setDefaultModel] = useState<ChatModelId>(
        CHAT_MODELS.includes(workspace.defaultModel as ChatModelId)
            ? (workspace.defaultModel as ChatModelId)
            : "gpt-4o-mini",
    );

    async function handleSave(event: React.FormEvent) {
        event.preventDefault();

        await updateWorkspace.mutateAsync({
            title: title.trim(),
            description: description.trim() || undefined,
            icon: icon.trim() || undefined,
            defaultModel,
        });
    }

    async function handleDelete() {
        await deleteWorkspace.mutateAsync(workspace.id);
        router.push(workspaceRoutes.list);
    }

    return (
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 p-6 md:p-10">
            <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                    <SettingsIcon className="size-3.5" />
                    Settings
                </span>
                <h2 className="font-heading text-3xl font-semibold tracking-tight md:text-4xl">
                    Notebook settings
                </h2>
                <p className="text-muted-foreground">
                    Manage this notebook&apos;s details and defaults.
                </p>
            </div>

            <form
                onSubmit={(event) => void handleSave(event)}
                className="space-y-6"
            >
                {/* General */}
                <section className="space-y-6 rounded-3xl border bg-card p-6 md:p-8">
                    <div className="flex items-center gap-4">
                        <span className="flex size-16 shrink-0 items-center justify-center rounded-2xl border bg-primary/10 text-3xl">
                            {icon.trim() || "📚"}
                        </span>
                        <div className="min-w-0">
                            <p className="truncate font-heading text-lg font-semibold">
                                {title.trim() || "Untitled notebook"}
                            </p>
                            <p className="text-sm text-muted-foreground">
                                Preview
                            </p>
                        </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-[1fr_8rem]">
                        <div className="space-y-2">
                            <Label htmlFor="title">Title</Label>
                            <Input
                                id="title"
                                value={title}
                                onChange={(event) =>
                                    setTitle(event.target.value)
                                }
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="icon">Icon</Label>
                            <Input
                                id="icon"
                                value={icon}
                                onChange={(event) =>
                                    setIcon(event.target.value)
                                }
                                placeholder="📚"
                                maxLength={8}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="description">Description</Label>
                        <Textarea
                            id="description"
                            value={description}
                            onChange={(event) =>
                                setDescription(event.target.value)
                            }
                            rows={3}
                        />
                    </div>
                </section>

                {/* Defaults */}
                <section className="space-y-4 rounded-3xl border bg-card p-6 md:p-8">
                    <div>
                        <h3 className="font-heading text-lg font-semibold">
                            Chat defaults
                        </h3>
                        <p className="text-sm text-muted-foreground">
                            The model used when you start a new chat here.
                        </p>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="defaultModel">Default chat model</Label>
                        <Select
                            value={defaultModel}
                            onValueChange={(value) =>
                                setDefaultModel(value as ChatModelId)
                            }
                        >
                            <SelectTrigger
                                id="defaultModel"
                                className="w-full sm:w-72"
                            >
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {CHAT_MODELS.map((model) => (
                                    <SelectItem key={model} value={model}>
                                        {CHAT_MODEL_LABELS[model]}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </section>

                <div className="flex justify-end">
                    <Button
                        type="submit"
                        className="rounded-full px-6"
                        disabled={updateWorkspace.isPending}
                    >
                        {updateWorkspace.isPending ? "Saving…" : "Save changes"}
                    </Button>
                </div>
            </form>

            {/* Danger zone */}
            <section className="flex flex-col gap-4 rounded-3xl border border-destructive/30 bg-destructive/5 p-6 sm:flex-row sm:items-center sm:justify-between md:p-8">
                <div className="flex items-start gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-destructive/10 text-destructive">
                        <AlertTriangleIcon className="size-5" />
                    </span>
                    <div>
                        <h3 className="font-heading font-semibold text-destructive">
                            Delete this notebook
                        </h3>
                        <p className="mt-1 max-w-md text-sm text-muted-foreground">
                            Permanently removes all sources, conversations and
                            indexed vectors. This can&apos;t be undone.
                        </p>
                    </div>
                </div>
                <Button
                    type="button"
                    variant="destructive"
                    className="shrink-0 rounded-full"
                    onClick={() => setDeleteOpen(true)}
                >
                    Delete notebook
                </Button>
            </section>

            <DeleteWorkspaceDialog
                workspace={workspace}
                open={deleteOpen}
                onOpenChange={setDeleteOpen}
                onConfirm={handleDelete}
                isPending={deleteWorkspace.isPending}
            />
        </div>
    );
}
