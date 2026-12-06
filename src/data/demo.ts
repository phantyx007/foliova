import { Portfolio } from "@/types/portfolio";

export const demoPortfolio: Portfolio = {
    slug: "kofi-mensah",
    fullName: "Kofi Mensah",
    title: "Développeur Full-Stack Junior",
    bio: "Passionné par le web, je crée des applications rapides et utiles pour des utilisateurs africains. Actuellement en recherche de stage.",
    location: "Lomé, Togo",
    language: "fr",
    contact: {
        email: "kofi@example.com",
        whatsapp: "22890000000",
        cvUrl: "#",
    },
    socials: [
        { platform: "github", url: "https://github.com/kofi" },
        { platform: "linkedin", url: "https://linkedin.com/in/kofi" },
    ],
    skills: ["React", "Next.js", "TypeScript", "Node.js", "Tailwind CSS"],
    projects: [
        {
            id: "1",
            title: "MarchéDuJour",
            description:
                "Application de commande en ligne pour les vendeurs de marché local.",
            link: "#",
            repoUrl: "#",
            tags: ["Next.js", "Supabase"],
        },
        {
            id: "2",
            title: "TogoMeteo",
            description: "Tableau de bord météo pour les agriculteurs.",
            tags: ["React", "API"],
        },
    ],
    experiences: [
        {
            id: "1",
            role: "Stagiaire développeur",
            company: "Startup Lomé",
            startDate: "2025-06",
            endDate: "2025-09",
            description: "Développement de fonctionnalités front-end.",
        },
    ],
    education: [
        {
            id: "1",
            school: "Université de Lomé",
            degree: "Licence en Informatique",
            startDate: "2022-10",
        },
    ],
    theme: {
        template: "animated",
        primaryColor: "#6366f1",
        mode: "light",
        font: "inter",
        animations: true,
    },
};