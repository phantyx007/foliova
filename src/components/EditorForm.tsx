"use client";

import { Portfolio } from "@/types/portfolio";
import ProjectsEditor from "@/components/ProjectsEditor";
import ExperiencesEditor from "@/components/ExperiencesEditor";
import EducationEditor from "@/components/EducationEditor";

type Props = {
    data: Portfolio;
    onChange: (data: Portfolio) => void;
};

const inputClass =
    "w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 outline-none focus:border-indigo-500";

export default function EditorForm({ data, onChange }: Props) {
    const set = <K extends keyof Portfolio>(key: K, value: Portfolio[K]) =>
        onChange({ ...data, [key]: value });

    return (
        <div className="space-y-4 p-4 text-neutral-900">
            <h2 className="text-lg font-bold">Mes informations</h2>

            <label className="block text-sm font-medium">
                Nom complet
                <input
                    className={inputClass}
                    value={data.fullName}
                    onChange={(e) => set("fullName", e.target.value)}
                />
            </label>

            <label className="block text-sm font-medium">
                Titre / métier
                <input
                    className={inputClass}
                    value={data.title}
                    onChange={(e) => set("title", e.target.value)}
                />
            </label>

            <label className="block text-sm font-medium">
                Localisation
                <input
                    className={inputClass}
                    value={data.location ?? ""}
                    onChange={(e) => set("location", e.target.value)}
                />
            </label>

            <label className="block text-sm font-medium">
                Bio
                <textarea
                    rows={4}
                    className={inputClass}
                    value={data.bio}
                    onChange={(e) => set("bio", e.target.value)}
                />
            </label>

            <label className="block text-sm font-medium">
                WhatsApp (ex : 22890000000)
                <input
                    className={inputClass}
                    value={data.contact.whatsapp ?? ""}
                    onChange={(e) =>
                        set("contact", { ...data.contact, whatsapp: e.target.value })
                    }
                />
            </label>

            <label className="block text-sm font-medium">
                Compétences (séparées par des virgules)
                <input
                    className={inputClass}
                    value={data.skills.join(", ")}
                    onChange={(e) =>
                        set(
                            "skills",
                            e.target.value.split(",").map((s) => s.trim()).filter(Boolean)
                        )
                    }
                />
            </label>

            <hr className="border-neutral-300" />

            <ProjectsEditor
                projects={data.projects}
                onChange={(projects) => set("projects", projects)}
            />

            <hr className="border-neutral-300" />

            <ExperiencesEditor
                experiences={data.experiences}
                onChange={(experiences) => set("experiences", experiences)}
            />

            <hr className="border-neutral-300" />

            <EducationEditor
                education={data.education}
                onChange={(education) => set("education", education)}
            />
        </div>
    );
}