import type { ComponentType } from "react";

import type { TemplateProps } from "./TemplateFrame";

/**
 * The single source of truth for which invoice templates exist.
 *
 * Replaces `import(\`.../InvoiceTemplate${templateId}\`)` — interpolating an id
 * into a module path meant an unknown id failed at import time and silently
 * returned null, and it gave no way to list the templates for a picker.
 *
 * Ids 1 and 2 keep their original layouts so invoices saved before this change
 * still render the way their author left them.
 */
export type TemplateEntry = {
    id: number;
    translationKey: string;
    load: () => Promise<{ default: ComponentType<TemplateProps> }>;
};

export const TEMPLATES: TemplateEntry[] = [
    {
        id: 1,
        translationKey: "classic",
        load: () => import("./layouts/Classic"),
    },
    {
        id: 2,
        translationKey: "modern",
        load: () => import("./layouts/Modern"),
    },
    {
        id: 3,
        translationKey: "sidebar",
        load: () => import("./layouts/Sidebar"),
    },
    {
        id: 4,
        translationKey: "boldHeader",
        load: () => import("./layouts/BoldHeader"),
    },
    {
        id: 5,
        translationKey: "minimal",
        load: () => import("./layouts/Minimal"),
    },
    {
        id: 6,
        translationKey: "letterhead",
        load: () => import("./layouts/Letterhead"),
    },
    {
        id: 7,
        translationKey: "compact",
        load: () => import("./layouts/Compact"),
    },
    {
        id: 8,
        translationKey: "twoTone",
        load: () => import("./layouts/TwoTone"),
    },
    {
        id: 9,
        translationKey: "bordered",
        load: () => import("./layouts/Bordered"),
    },
    {
        id: 10,
        translationKey: "leftRail",
        load: () => import("./layouts/LeftRail"),
    },
    {
        id: 11,
        translationKey: "statement",
        load: () => import("./layouts/Statement"),
    },
    {
        id: 12,
        translationKey: "corner",
        load: () => import("./layouts/Corner"),
    },
    {
        id: 13,
        translationKey: "column",
        load: () => import("./layouts/Column"),
    },
];

export const DEFAULT_TEMPLATE_ID = 1;

export function getTemplateEntry(id: number): TemplateEntry | undefined {
    return TEMPLATES.find((t) => t.id === id);
}
