"use client";

import { Project } from "@/types/portfolio";

type Props = {
    projects: Project[];
    onChange: (projects: Project[]) => void;
};

const inputClass =
    "w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 outline-none focus:border-indigo-500";

export default function ProjectsEditor({ projects, onChange }: Props) {
    const update = (id: string, changes: Partial<Project>) =>
        onChange(projects.map((p) => (p.id === id ? { ...p, ...changes } : p)));

    const remove = (id: string) => onChange(projects.filter((p) => p.id !== id));

    const add = () =>
        onChange([
            ...projects,
            {
                id: crypto.randomUUID(),
                title: "Nouveau projet",
                description: "Décris ton projet ici.",
                tags: [],
            },
        ]);

    return (
        <div className="space-y-4 text-neutral-900">
            <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold">Mes projets</h2>
                <button
                    onClick={add}
                    className="rounded-full bg-neutral-900 px-3 py-1 text-sm font-semibold text-white"
                >
                    + Ajouter
                </button>
            </div>

            {projects.length === 0 && (
                <p className="text-sm opacity-60">Aucun projet pour l'instant.</p>
            )}

            {projects.map((p, index) => (
                <div
                    key={p.id}
                    className="space-y-2 rounded-xl border border-neutral-300 bg-white p-3"
                >
                    <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold opacity-60">
                            Projet {index + 1}
                        </span>
                        <button
                            onClick={() => remove(p.id)}
                            className="text-xs font-semibold text-red-600"
                        >
                            Supprimer
                        </button>
                    </div>

                    <label className="block text-xs font-medium">
                        Titre
                        <input
                            className={inputClass}
                            value={p.title}
                            onChange={(e) => update(p.id, { title: e.target.value })}
                        />
                    </label>

                    <label className="block text-xs font-medium">
                        Description
                        <textarea
                            rows={3}
                            className={inputClass}
                            value={p.description}
                            onChange={(e) => update(p.id, { description: e.target.value })}
                        />
                    </label>

                    <label className="block text-xs font-medium">
                        Lien du projet
                        <input
                            className={inputClass}
                            placeholder="https://..."
                            value={p.link ?? ""}
                            onChange={(e) => update(p.id, { link: e.target.value })}
                        />
                    </label>

                    <label className="block text-xs font-medium">
                        Lien du code (GitHub)
                        <input
                            className={inputClass}
                            placeholder="https://github.com/..."
                            value={p.repoUrl ?? ""}
                            onChange={(e) => update(p.id, { repoUrl: e.target.value })}
                        />
                    </label>

                    <label className="block text-xs font-medium">
                        Tags (séparés par des virgules)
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