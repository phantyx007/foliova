"use client";

import { Experience } from "@/types/portfolio";

type Props = {
    experiences: Experience[];
    onChange: (experiences: Experience[]) => void;
};

const inputClass =
    "w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 outline-none focus:border-indigo-500";

export default function ExperiencesEditor({ experiences, onChange }: Props) {
    const update = (id: string, changes: Partial<Experience>) =>
        onChange(experiences.map((e) => (e.id === id ? { ...e, ...changes } : e)));

    const remove = (id: string) =>
        onChange(experiences.filter((e) => e.id !== id));

    const add = () =>
        onChange([
            ...experiences,
            {
                id: crypto.randomUUID(),
                role: "Nouveau poste",
                company: "Entreprise",
                startDate: "2025-01",
                description: "",
            },
        ]);

    return (
        <div className="space-y-4 text-neutral-900">
            <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold">Mes expériences</h2>
                <button
                    onClick={add}
                    className="rounded-full bg-neutral-900 px-3 py-1 text-sm font-semibold text-white"
                >
                    + Ajouter
                </button>
            </div>

            {experiences.length === 0 && (
                <p className="text-sm opacity-60">Aucune expérience pour l'instant.</p>
            )}

            {experiences.map((e, index) => (
                <div
                    key={e.id}
                    className="space-y-2 rounded-xl border border-neutral-300 bg-white p-3"
                >
                    <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold opacity-60">
                            Expérience {index + 1}
                        </span>
                        <button
                            onClick={() => remove(e.id)}
                            className="text-xs font-semibold text-red-600"
                        >
                            Supprimer
                        </button>
                    </div>

                    <label className="block text-xs font-medium">
                        Poste
                        <input
                            className={inputClass}
                            value={e.role}
                            onChange={(ev) => update(e.id, { role: ev.target.value })}
                        />
                    </label>

                    <label className="block text-xs font-medium">
                        Entreprise
                        <input
                            className={inputClass}
                            value={e.company}
                            onChange={(ev) => update(e.id, { company: ev.target.value })}
                        />
                    </label>

                    <div className="grid grid-cols-2 gap-2">
                        <label className="block text-xs font-medium">
                            Début
                            <input
                                type="month"
                                className={inputClass}
                                value={e.startDate}
                                onChange={(ev) => update(e.id, { startDate: ev.target.value })}
                            />
                        </label>
                        <label className="block text-xs font-medium">
                            Fin (vide = en cours)
                            <input
                                type="month"
                                className={inputClass}
                                value={e.endDate ?? ""}
                                onChange={(ev) =>
                                    update(e.id, { endDate: ev.target.value || undefined })
                                }
                            />
                        </label>
                    </div>

                    <label className="block text-xs font-medium">
                        Description
                        <textarea
                            rows={3}
                            className={inputClass}
                            value={e.description ?? ""}
                            onChange={(ev) => update(e.id, { description: ev.target.value })}
                        />
                    </label>
                </div>
            ))}
        </div>
    );
}