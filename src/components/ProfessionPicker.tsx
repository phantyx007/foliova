"use client";

import { useState } from "react";
import { starters, Starter } from "@/data/starters";

type Props = {
    onPick: (starter: Starter, lang: "fr" | "en") => void;
    onSignOut: () => void;
};

export default function ProfessionPicker({ onPick, onSignOut }: Props) {
    const [lang, setLang] = useState<"fr" | "en">("fr");
    const en = lang === "en";

    return (
        <div className="min-h-screen bg-neutral-50 px-4 py-12 text-neutral-900">
            <div className="mx-auto max-w-3xl">
                <div className="mb-8 flex items-start justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold">
                            {en ? "What is your profession?" : "Quel est ton métier ?"}
                        </h1>
                        <p className="mt-2 opacity-70">
                            {en
                                ? "Pick a starting point. You can edit everything afterwards."
                                : "Choisis un point de départ. Tu pourras tout modifier ensuite."}
                        </p>
                    </div>
                    <button
                        onClick={onSignOut}
                        className="rounded-full bg-neutral-200 px-3 py-1.5 text-sm font-semibold"
                    >
                        {en ? "Sign out" : "Déconnexion"}
                    </button>
                </div>

                <div className="mb-6 flex items-center gap-2 text-sm">
                    <span className="font-semibold">{en ? "Language:" : "Langue :"}</span>
                    {(["fr", "en"] as const).map((l) => (
                        <button
                            key={l}
                            onClick={() => setLang(l)}
                            className={`rounded-full px-3 py-1 uppercase ${lang === l ? "bg-neutral-900 text-white" : "bg-neutral-200"
                                }`}
                        >
                            {l}
                        </button>
                    ))}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                    {starters.map((s) => (
                        <button
                            key={s.id}
                            onClick={() => onPick(s, lang)}
                            className="rounded-2xl border border-neutral-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:border-indigo-500 hover:shadow-md"
                        >
                            <div className="text-3xl">{s.emoji}</div>
                            <h2 className="mt-3 text-lg font-bold">{s.label}</h2>
                            <p className="mt-1 text-sm opacity-70">{s.description}</p>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}