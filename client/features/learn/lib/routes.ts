export const learnRoutes = {
  //list of generated artifacts
  hub: (workspaceId: string) => `/workspace/${workspaceId}/learn`,
  //The page for one item from that hub.
  detail: (workspaceId: string, artifactId: string) =>
    `/workspace/${workspaceId}/learn/${artifactId}`,
} as const;
