const GRADIENTS = [
    "from-indigo-500/20 to-indigo-500/5",
    "from-violet-500/20 to-violet-500/5",
    "from-blue-500/20 to-indigo-500/5",
    "from-purple-500/20 to-violet-500/5",
    "from-sky-500/20 to-indigo-500/5",
    "from-indigo-500/25 to-purple-500/5",
    "from-slate-500/20 to-indigo-500/5",
    "from-fuchsia-500/15 to-violet-500/5",
] as const;

function hashString(value: string) {
    let hash = 0;

    for (let index = 0; index < value.length; index += 1) {
        hash = (hash << 5) - hash + value.charCodeAt(index);
        hash |= 0;
    }

    return Math.abs(hash);
}

export function getWorkspaceGradient(workspaceId: string) {
    return GRADIENTS[hashString(workspaceId) % GRADIENTS.length];
}
