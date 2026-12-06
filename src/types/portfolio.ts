export type TemplateId = "minimal" | "animated";

export interface Portfolio {
    // Identité
    slug: string; // ex: "kofi-mensah"
    fullName: string;
    title: string; // ex: "Développeur Full-Stack"
    bio: string;
    photoUrl?: string;
    location?: string; // ex: "Lomé, Togo"
    language: "fr" | "en";

    // Contact et réseaux
    contact: {
        email?: string;
        whatsapp?: string; // ex: "22890000000" (sans + ni espaces)
        cvUrl?: string;
    };
    socials: {
        platform:
        | "github"
        | "linkedin"
        | "twitter"
        | "instagram"
        | "behance"
        | "dribbble"
        | "youtube"
        | "website";
        url: string;
    }[];

    // Contenu
    skills: string[];
    projects: Project[];
    experiences: Experience[];
    education: Education[];

    // Apparence
    theme: {
        template: TemplateId;
        primaryColor: string; // ex: "#6366f1"
        mode: "light" | "dark";
        font: "inter" | "poppins" | "playfair";
        animations: boolean; // animé ou non
    };
}

export interface Project {
    id: string;
    title: string;
    description: string;
    imageUrl?: string;
    link?: string;
    repoUrl?: string;
    tags: string[];
}

export interface Experience {
    id: string;
    role: string;
    company: string;
    startDate: string; // "2025-06"
    endDate?: string; // vide = en cours
    description?: string;
}

export interface Education {
    id: string;
    school: string;
    degree: string;
    startDate: string;
    endDate?: string;
}