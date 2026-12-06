import { Portfolio } from "@/types/portfolio";

export type Starter = {
    id: string;
    label: string;
    emoji: string;
    description: string;
    data: Omit<Portfolio, "slug">;
};

export const starters: Starter[] = [
    {
        id: "developer",
        label: "Développeur",
        emoji: "💻",
        description: "Projets, stack technique, GitHub",
        data: {
            fullName: "Ton Nom",
            title: "Développeur Web",
            bio: "Je crée des applications web rapides et utiles. Décris ici ce qui te passionne et le type de projets que tu cherches.",
            location: "Ville, Pays",
            language: "fr",
            contact: {},
            socials: [],
            skills: ["HTML", "CSS", "JavaScript", "React", "Git"],
            projects: [
                {
                    id: "p1",
                    title: "Mon premier projet",
                    description:
                        "Explique en une phrase le problème que ce projet résout et ce que tu as fait.",
                    tags: ["React", "API"],
                },
                {
                    id: "p2",
                    title: "Mon deuxième projet",
                    description: "Décris ton projet ici.",
                    tags: ["JavaScript"],
                },
            ],
            experiences: [],
            education: [],
            theme: {
                template: "minimal",
                primaryColor: "#6366f1",
                mode: "dark",
                font: "inter",
                animations: false,
            },
        },
    },
    {
        id: "designer",
        label: "Designer",
        emoji: "🎨",
        description: "Galerie de réalisations, style visuel",
        data: {
            fullName: "Ton Nom",
            title: "Designer graphique",
            bio: "Je conçois des identités visuelles et des interfaces claires. Parle ici de ton style et de tes clients.",
            location: "Ville, Pays",
            language: "fr",
            contact: {},
            socials: [],
            skills: ["Figma", "Photoshop", "Illustrator", "Branding", "UI/UX"],
            projects: [
                {
                    id: "p1",
                    title: "Identité visuelle",
                    description: "Logo, couleurs et charte graphique pour un client.",
                    tags: ["Branding", "Logo"],
                },
                {
                    id: "p2",
                    title: "Maquette d'application",
                    description: "Conception d'une interface mobile.",
                    tags: ["Figma", "UI"],
                },
            ],
            experiences: [],
            education: [],
            theme: {
                template: "animated",
                primaryColor: "#f43f5e",
                mode: "light",
                font: "poppins",
                animations: true,
            },
        },
    },
    {
        id: "student",
        label: "Étudiant",
        emoji: "🎓",
        description: "Parcours, stages, compétences",
        data: {
            fullName: "Ton Nom",
            title: "Étudiant en [ta filière]",
            bio: "Étudiant motivé à la recherche d'un stage. Indique ta filière, ton niveau et ce que tu veux apprendre.",
            location: "Ville, Pays",
            language: "fr",
            contact: {},
            socials: [],
            skills: ["Travail en équipe", "Recherche", "Bureautique", "Anglais"],
            projects: [
                {
                    id: "p1",
                    title: "Projet de classe",
                    description: "Décris un projet réalisé pendant tes études.",
                    tags: ["Université"],
                },
            ],
            experiences: [
                {
                    id: "e1",
                    role: "Stagiaire",
                    company: "Nom de l'entreprise",
                    startDate: "2025-06",
                    endDate: "2025-08",
                    description: "Ce que tu as appris et réalisé pendant ce stage.",
                },
            ],
            education: [
                {
                    id: "ed1",
                    school: "Ton école ou université",
                    degree: "Ton diplôme",
                    startDate: "2023-10",
                },
            ],
            theme: {
                template: "minimal",
                primaryColor: "#10b981",
                mode: "light",
                font: "inter",
                animations: false,
            },
        },
    },
    {
        id: "creative",
        label: "Créatif",
        emoji: "📸",
        description: "Photo, vidéo, musique, contenu",
        data: {
            fullName: "Ton Nom",
            title: "Photographe / Vidéaste",
            bio: "Je raconte des histoires en images. Présente ton univers et ce que tu proposes à tes clients.",
            location: "Ville, Pays",
            language: "fr",
            contact: {},
            socials: [],
            skills: ["Photographie", "Montage vidéo", "Retouche", "Direction artistique"],
            projects: [
                {
                    id: "p1",
                    title: "Reportage mariage",
                    description: "Une série de photos réalisée pour un événement.",
                    tags: ["Photo", "Événement"],
                },
                {
                    id: "p2",
                    title: "Clip musical",
                    description: "Réalisation et montage d'un clip.",
                    tags: ["Vidéo"],
                },
            ],
            experiences: [],
            education: [],
            theme: {
                template: "animated",
                primaryColor: "#f59e0b",
                mode: "dark",
                font: "playfair",
                animations: true,
            },
        },
    },
    {
        id: "blank",
        label: "Autre / Partir de zéro",
        emoji: "✨",
        description: "Un portfolio simple à remplir librement",
        data: {
            fullName: "Ton Nom",
            title: "Ton métier",
            bio: "Présente-toi en deux ou trois phrases.",
            language: "fr",
            contact: {},
            socials: [],
            skills: [],
            projects: [],
            experiences: [],
            education: [],
            theme: {
                template: "minimal",
                primaryColor: "#0ea5e9",
                mode: "light",
                font: "inter",
                animations: false,
            },
        },
    },
];

export function createFromStarter(starter: Starter, userId: string): Portfolio {
    return {
        ...starter.data,
        slug: `user-${userId.slice(0, 8)}`,
    };
}

// Textes d'exemple en anglais, appliqués par-dessus la version française
const enOverrides: Record<
    string,
    {
        fullName: string;
        title: string;
        bio: string;
        location?: string;
        skills: string[];
        projects: { title: string; description: string }[];
        experiences?: { role: string; company: string; description: string }[];
        education?: { school: string; degree: string }[];
    }
> = {
    developer: {
        fullName: "Your Name",
        title: "Web Developer",
        bio: "I build fast, useful web applications. Describe what you are passionate about and the kind of projects you are looking for.",
        location: "City, Country",
        skills: ["HTML", "CSS", "JavaScript", "React", "Git"],
        projects: [
            {
                title: "My first project",
                description:
                    "Explain in one sentence the problem this project solves and what you did.",
            },
            { title: "My second project", description: "Describe your project here." },
        ],
    },
    designer: {
        fullName: "Your Name",
        title: "Graphic Designer",
        bio: "I design visual identities and clear interfaces. Talk about your style and your clients.",
        location: "City, Country",
        skills: ["Figma", "Photoshop", "Illustrator", "Branding", "UI/UX"],
        projects: [
            {
                title: "Visual identity",
                description: "Logo, colors and brand guidelines for a client.",
            },
            { title: "App mockup", description: "Design of a mobile interface." },
        ],
    },
    student: {
        fullName: "Your Name",
        title: "Student in [your field]",
        bio: "Motivated student looking for an internship. Mention your field, your level and what you want to learn.",
        location: "City, Country",
        skills: ["Teamwork", "Research", "Office tools", "English"],
        projects: [
            {
                title: "Class project",
                description: "Describe a project you completed during your studies.",
            },
        ],
        experiences: [
            {
                role: "Intern",
                company: "Company name",
                description: "What you learned and achieved during this internship.",
            },
        ],
        education: [{ school: "Your school or university", degree: "Your degree" }],
    },
    creative: {
        fullName: "Your Name",
        title: "Photographer / Videographer",
        bio: "I tell stories through images. Present your universe and what you offer your clients.",
        location: "City, Country",
        skills: ["Photography", "Video editing", "Retouching", "Art direction"],
        projects: [
            {
                title: "Wedding coverage",
                description: "A photo series made for an event.",
            },
            { title: "Music video", description: "Directing and editing a clip." },
        ],
    },
    blank: {
        fullName: "Your Name",
        title: "Your profession",
        bio: "Introduce yourself in two or three sentences.",
        skills: [],
        projects: [],
    },
};

export function createFromStarterLang(
    starter: Starter,
    userId: string,
    lang: "fr" | "en"
): Portfolio {
    const base = createFromStarter(starter, userId);
    if (lang === "fr") return base;

    const en = enOverrides[starter.id];
    if (!en) return { ...base, language: "en" };

    return {
        ...base,
        language: "en",
        fullName: en.fullName,
        title: en.title,
        bio: en.bio,
        location: base.location ? en.location : undefined,
        skills: en.skills,
        projects: base.projects.map((p, i) => ({
            ...p,
            title: en.projects[i]?.title ?? p.title,
            description: en.projects[i]?.description ?? p.description,
        })),
        experiences: base.experiences.map((e, i) => ({
            ...e,
            role: en.experiences?.[i]?.role ?? e.role,
            company: en.experiences?.[i]?.company ?? e.company,
            description: en.experiences?.[i]?.description ?? e.description,
        })),
        education: base.education.map((ed, i) => ({
            ...ed,
            school: en.education?.[i]?.school ?? ed.school,
            degree: en.education?.[i]?.degree ?? ed.degree,
        })),
    };
}