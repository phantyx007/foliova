export type Plan = "free" | "pro";

export const LIMITS = {
    free: { maxProjects: 3, animated: false, watermark: true },
    pro: { maxProjects: 50, animated: true, watermark: false },
};

export const CONTACT_WHATSAPP = "22893817476"