export type Plan = "free" | "standard" | "pro" | "premium";

export const PLAN_ORDER: Plan[] = ["free", "standard", "pro", "premium"];

type PlanInfo = {
    label: string;
    audience: string;
    priceMonthly: number; // en FCFA, 0 = gratuit
    maxProjects: number;
    animated: boolean;
    watermark: boolean;
};

export const LIMITS: Record<Plan, PlanInfo> = {
    free: {
        label: "Gratuit",
        audience: "Pour découvrir Foliova",
        priceMonthly: 0,
        maxProjects: 3,
        animated: false,
        watermark: true,
    },
    standard: {
        label: "Standard",
        audience: "Étudiants et juniors",
        priceMonthly: 1000,
        maxProjects: 10,
        animated: true,
        watermark: true,
    },
    pro: {
        label: "Pro",
        audience: "Freelances et créatifs",
        priceMonthly: 2500,
        maxProjects: 25,
        animated: true,
        watermark: false,
    },
    premium: {
        label: "Premium",
        audience: "Associations et petites entreprises",
        priceMonthly: 7500,
        maxProjects: 50,
        animated: true,
        watermark: false,
    },
};

export function formatPrice(amount: number): string {
    if (amount === 0) return "0 FCFA";
    return `${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")} FCFA`;
}

// ====== À PERSONNALISER ======
export const CONTACT_WHATSAPP = "22890000000";
// =============================