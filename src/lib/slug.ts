const RESERVED = [
    "api", "admin", "login", "signup", "app", "dashboard", "editor",
    "pricing", "about", "contact", "settings", "foliova", "www", "_next",
];

export function normalizeSlug(value: string): string {
    return value
        .toLowerCase()
        .replace(/\s+/g, "-")
        .replace(/[^a-z0-9-]/g, "")
        .slice(0, 30);
}

export type SlugIssue = "short" | "reserved" | "";

export function slugError(slug: string): SlugIssue {
    if (!/^[a-z0-9-]{3,30}$/.test(slug)) return "short";
    if (RESERVED.includes(slug)) return "reserved";
    return "";
}