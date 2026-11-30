// Central place for building URLs of the sources pages,
// so paths aren't hard-coded across the app
export const sourceRoutes = {
    // Page listing all sources in a workspace
  list: (workspaceId: string) => `/workspace/${workspaceId}/sources`,
   // Page for a single source
  detail: (workspaceId: string, sourceId: string) =>
    `/workspace/${workspaceId}/sources/${sourceId}`,
} as const;
