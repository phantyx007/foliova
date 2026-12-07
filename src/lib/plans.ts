export type Plan = "free" | "standard" | "pro" | "premium";

export const PLAN_ORDER: Plan[] = ["free", "standard", "pro", "premium"];

type PlanInfo = {
    label: string;
    audience: string;
    maxProjects: number;
    animated: boolean;
    watermark: boolean;
};

export const LIMITS: Record<Plan, PlanInfo> = {
    free: {
        label: "Gratuit",
        audience: "Pour découvrir Foliova",
        maxProjects: 3,
        animated: false,
        watermark: true,
    },
    standard: {
        label: "Standard",
        audience: "Étudiants et juniors",
        maxProjects: 10,
        animated: true,
        watermark: true,
    },
    pro: {
        label: "Pro",
        audience: "Freelances et créatifs",
        maxProjects: 25,
        animated: true,
        watermark: false,
    },
    premium: {
        label: "Premium",
        audience: "Associations et petites entreprises",
        maxProjects: 50,
        animated: true,
        watermark: false,
    },
};

// ====== À PERSONNALISER ======
export const CONTACT_WHATSAPP = "22890000000";
// =============================