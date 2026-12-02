"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createConversation,
  deleteConversation,
  listConversationMessages,
  listConversations,
  parseCitations,
} from "../lib/api";

/** Builds the React Query cache keys for a workspace's chat data (all, conversations, and messages). */
export function chatKeys(workspaceId: string) {
  return {
    all: ["chat", workspaceId] as const,
    conversations: () => ["chat", workspaceId, "conversations"] as const,
    messages: (conversationId: string) =>
      ["chat", workspaceId, "messages", conversationId] as const,
  };
}

/** Fetches the list of conversations in a workspace. */
export function useConversations(workspaceId: string) {
  return useQuery({
    queryKey: chatKeys(workspaceId).conversations(),
    queryFn: () => listConversations(workspaceId),
  });
}

/** Fetches the messages of one conversation, and stays idle until a conversation is selected. */
export function useConversationMessages(
  workspaceId: string,
  conversationId: string | null,
) {
  return useQuery({
    queryKey: chatKeys(workspaceId).messages(conversationId ?? "none"),
    queryFn: () =>
      conversationId
        ? listConversationMessages(workspaceId, conversationId)
        : Promise.resolve([]),
    enabled: Boolean(conversationId),
  });
}

/** Creates a new conversation, then refreshes the conversation list. */
export function useCreateConversation(workspaceId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (title?: string) => createConversation(workspaceId, title),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: chatKeys(workspaceId).conversations(),
      });
    },
  });
}

/** Deletes a conversation, then refreshes all of the workspace's chat data. */
export function useDeleteConversation(workspaceId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (conversationId: string) =>
      deleteConversation(workspaceId, conversationId),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: chatKeys(workspaceId).all,
      });
    },
  });
}

/** Maps each assistant message ID to its parsed citations, skipping messages without any. */
export function buildCitationMap(
  messages: Awaited<ReturnType<typeof listConversationMessages>>,
) {
  const map: Record<
    string,
    NonNullable<ReturnType<typeof parseCitations>>
  > = {};

  for (const message of messages) {
    if (message.role === "ASSISTANT") {
      const citations = parseCitations(message.citations);
      if (citations?.length) {
        map[message.id] = citations;
      }
    }
  }

  return map;
}
