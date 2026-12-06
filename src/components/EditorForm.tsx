"use client";

import { Portfolio } from "@/types/portfolio";
import { ui } from "@/lib/i18n";
import ProjectsEditor from "@/components/ProjectsEditor";
import ExperiencesEditor from "@/components/ExperiencesEditor";
import EducationEditor from "@/components/EducationEditor";

type Props = {
    data: Portfolio;
    maxProjects: number;
    onChange: (data: Portfolio) => void;
};

const inputClass =
    "w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 outline-none focus:border-indigo-500";

export default function EditorForm({ data, maxProjects, onChange }: Props) {
    const u = ui[data.language];
    const set = <K extends keyof Portfolio>(key: K, value: Portfolio[K]) =>
        onChange({ ...data, [key]: value });

    return (
        <div className="space-y-4 p-4 text-neutral-900">
            <h2 className="text-lg font-bold">{u.myInfo}</h2>

            <label className="block text-sm font-medium">
                {u.fullName}
                <input
                    className={inputClass}
                    value={data.fullName}
                    onChange={(e) => set("fullName", e.target.value)}
                />
            </label>

            <label className="block text-sm font-medium">
                {u.jobTitle}
                <input
                    className={inputClass}
                    value={data.title}
                    onChange={(e) => set("title", e.target.value)}
                />
            </label>

            <label className="block text-sm font-medium">
                {u.location}
                <input
                    className={inputClass}
                    value={data.location ?? ""}
                    onChange={(e) => set("location", e.target.value)}
                />
            </label>

            <label className="block text-sm font-medium">
                {u.bio}
                <textarea
                    rows={4}
                    className={inputClass}
                    value={data.bio}
                    onChange={(e) => set("bio", e.target.value)}
                />
            </label>

            <label className="block text-sm font-medium">
                {u.whatsappField}
                <input
                    className={inputClass}
                    value={data.contact.whatsapp ?? ""}
                    onChange={(e) =>
                        set("contact", { ...data.contact, whatsapp: e.target.value })
                    }
                />
            </label>

            <label className="block text-sm font-medium">
                {u.skillsField}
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
                lang={data.language}
                projects={data.projects}
                maxProjects={maxProjects}
                onChange={(projects) => set("projects", projects)}
            />

            <hr className="border-neutral-300" />

            <ExperiencesEditor
                lang={data.language}
                experiences={data.experiences}
                onChange={(experiences) => set("experiences", experiences)}
            />

            <hr className="border-neutral-300" />

            <EducationEditor
                lang={data.language}
                education={data.education}
                onChange={(education) => set("education", education)}
            />
        </div>
    );
}