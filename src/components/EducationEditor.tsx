"use client";

import { Education } from "@/types/portfolio";
import { ui, Lang } from "@/lib/i18n";

type Props = {
    lang: Lang;
    education: Education[];
    onChange: (education: Education[]) => void;
};

const inputClass =
    "w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 outline-none focus:border-indigo-500";

export default function EducationEditor({ lang, education, onChange }: Props) {
    const u = ui[lang];

    const update = (id: string, changes: Partial<Education>) =>
        onChange(education.map((e) => (e.id === id ? { ...e, ...changes } : e)));

    const remove = (id: string) => onChange(education.filter((e) => e.id !== id));

    const add = () =>
        onChange([
            ...education,
            {
                id: crypto.randomUUID(),
                school: u.newSchool,
                degree: u.newDegree,
                startDate: "2025-01",
            },
        ]);

    return (
        <div className="space-y-4 text-neutral-900">
            <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold">{u.myEducation}</h2>
                <button
                    onClick={add}
                    className="rounded-full bg-neutral-900 px-3 py-1 text-sm font-semibold text-white"
                >
                    {u.add}
                </button>
            </div>

            {education.length === 0 && (
                <p className="text-sm opacity-60">{u.noEducation}</p>
            )}

            {education.map((ed, index) => (
                <div
                    key={ed.id}
                    className="space-y-2 rounded-xl border border-neutral-300 bg-white p-3"
                >
                    <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold opacity-60">
                            {u.educationItem} {index + 1}
                        </span>
                        <button
                            onClick={() => remove(ed.id)}
                            className="text-xs font-semibold text-red-600"
                        >
                            {u.remove}
                        </button>
                    </div>

                    <label className="block text-xs font-medium">
                        {u.degree}
                        <input
                            className={inputClass}
                            value={ed.degree}
                            onChange={(ev) => update(ed.id, { degree: ev.target.value })}
                        />
                    </label>

                    <label className="block text-xs font-medium">
                        {u.school}
                        <input
                            className={inputClass}
                            value={ed.school}
                            onChange={(ev) => update(ed.id, { school: ev.target.value })}
                        />
                    </label>

                    <div className="grid grid-cols-2 gap-2">
                        <label className="block text-xs font-medium">
                            {u.start}
                            <input
                                type="month"
                                className={inputClass}
                                value={ed.startDate}
                                onChange={(ev) => update(ed.id, { startDate: ev.target.value })}
                            />
                        </label>
                        <label className="block text-xs font-medium">
                            {u.end}
                            <input
                                type="month"
                                className={inputClass}
                                value={ed.endDate ?? ""}
                                onChange={(ev) =>
                                    update(ed.id, { endDate: ev.target.value || undefined })
                                }
                            />
                        </label>
                    </div>
                </div>
            ))}
        </div>
    );
}