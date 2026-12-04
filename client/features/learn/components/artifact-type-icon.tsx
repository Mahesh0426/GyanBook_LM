import {
    BrainCircuitIcon,
    FileTextIcon,
    LayersIcon,
    ListChecksIcon,
    NetworkIcon,
    NotebookTextIcon,
    type LucideIcon,
} from "lucide-react";
import type { ArtifactType } from "../lib/types";

export const ARTIFACT_TYPE_ICONS: Record<ArtifactType, LucideIcon> = {
    SUMMARY: NotebookTextIcon,
    TAKEAWAYS: ListChecksIcon,
    FLASHCARDS: LayersIcon,
    QUIZ: BrainCircuitIcon,
    MINDMAP: NetworkIcon,
    REPORT: FileTextIcon,
};
