"use client";

import { Project } from "@/types/portfolio";
import { ui, Lang } from "@/lib/i18n";

type Props = {
    lang: Lang;
    projects: Project[];
    maxProjects: number;
    onChange: (projects: Project[]) => void;
};

const inputClass =
    "w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 outline-none focus:border-indigo-500";

export default function ProjectsEditor({
    lang,
    projects,
    maxProjects,
    onChange,
}: Props) {
    const u = ui[lang];
    const limitReached = projects.length >= maxProjects;

    const update = (id: string, changes: Partial<Project>) =>
        onChange(projects.map((p) => (p.id === id ? { ...p, ...changes } : p)));

    const remove = (id: string) => onChange(projects.filter((p) => p.id !== id));

    const add = () => {
        if (limitReached) return;
        onChange([
            ...projects,
            {
                id: crypto.randomUUID(),
                title: u.newProject,
                description: u.newProjectDesc,
                tags: [],
            },
        ]);
    };

    return (
        <div className="space-y-4 text-neutral-900">
            <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold">{u.myProjects}</h2>
                <button
                    onClick={add}
                    disabled={limitReached}
                    className="rounded-full bg-neutral-900 px-3 py-1 text-sm font-semibold text-white disabled:opacity-40"
                >
                    {u.add}
                </button>
            </div>

            <p className="text-xs opacity-60">
                {projects.length} / {maxProjects}
                {limitReached &&
                    (lang === "fr"
                        ? " · Limite atteinte (passe à l'offre supérieure pour plus)"
                        : " · Limit reached (upgrade your plan for more)")}
            </p>

            {projects.length === 0 && (
                <p className="text-sm opacity-60">{u.noProjects}</p>
            )}

            {projects.map((p, index) => (
                <div
                    key={p.id}
                    className="space-y-2 rounded-xl border border-neutral-300 bg-white p-3"
                >
                    <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold opacity-60">
                            {u.project} {index + 1}
                        </span>
                        <button
                            onClick={() => remove(p.id)}
                            className="text-xs font-semibold text-red-600"
                        >
                            {u.remove}
                        </button>
                    </div>

                    <label className="block text-xs font-medium">
                        {u.projectTitle}
                        <input
                            className={inputClass}
                            value={p.title}
                            onChange={(e) => update(p.id, { title: e.target.value })}
                        />
                    </label>

                    <label className="block text-xs font-medium">
                        {u.description}
                        <textarea
                            rows={3}
                            className={inputClass}
                            value={p.description}
                            onChange={(e) => update(p.id, { description: e.target.value })}
                        />
                    </label>

                    <label className="block text-xs font-medium">
                        {u.projectLink}
                        <input
                            className={inputClass}
                            placeholder="https://..."
                            value={p.link ?? ""}
                            onChange={(e) => update(p.id, { link: e.target.value })}
                        />
                    </label>

                    <label className="block text-xs font-medium">
                        {u.codeLink}
                        <input
                            className={inputClass}
                            placeholder="https://github.com/..."
                            value={p.repoUrl ?? ""}
                            onChange={(e) => update(p.id, { repoUrl: e.target.value })}
                        />
                    </label>

                    <label className="block text-xs font-medium">
                        {u.tagsField}
                        <input
                            className={inputClass}
                            value={p.tags.join(", ")}
                            onChange={(e) =>
                                update(p.id, {
                                    tags: e.target.value
                                        .split(",")
                                        .map((t) => t.trim())
                                        .filter(Boolean),
                                })
                            }
                        />
                    </label>
                </div>
            ))}
        </div>
    );
}