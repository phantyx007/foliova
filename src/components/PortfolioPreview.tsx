"use client";

import { useState } from "react";
import MinimalTemplate from "@/components/templates/MinimalTemplate";
import AnimatedTemplate from "@/components/templates/AnimatedTemplate";
import { Portfolio } from "@/types/portfolio";
import EditorForm from "@/components/EditorForm";
const COLORS = ["#6366f1", "#10b981", "#f43f5e", "#f59e0b", "#0ea5e9"];

export default function PortfolioPreview({ initial }: { initial: Portfolio }) {
    const [data, setData] = useState<Portfolio>(initial);

    const updateTheme = (changes: Partial<Portfolio["theme"]>) => {
        setData((d) => ({ ...d, theme: { ...d.theme, ...changes } }));
    };

    const isAnimated = data.theme.template === "animated";

    return (
        <div>
            {/* Barre de réglages */}
            <div className="sticky top-0 z-50 flex flex-wrap items-center gap-4 border-b border-neutral-300 bg-white/95 px-4 py-3 text-sm text-neutral-900 backdrop-blur">
                {/* Animé ou non */}
                <div className="flex items-center gap-2">
                    <span className="font-semibold">Design :</span>
                    <button
                        onClick={() => updateTheme({ template: "minimal", animations: false })}
                        className={`rounded-full px-3 py-1 ${!isAnimated ? "bg-neutral-900 text-white" : "bg-neutral-200"
                            }`}
                    >
                        Classique
                    </button>
                    <button
                        onClick={() => updateTheme({ template: "animated", animations: true })}
                        className={`rounded-full px-3 py-1 ${isAnimated ? "bg-neutral-900 text-white" : "bg-neutral-200"
                            }`}
                    >
                        Animé
                    </button>
                </div>

                {/* Mode clair / sombre */}
                <div className="flex items-center gap-2">
                    <span className="font-semibold">Mode :</span>
                    <button
                        onClick={() => updateTheme({ mode: "light" })}
                        className={`rounded-full px-3 py-1 ${data.theme.mode === "light" ? "bg-neutral-900 text-white" : "bg-neutral-200"
                            }`}
                    >
                        Clair
                    </button>
                    <button
                        onClick={() => updateTheme({ mode: "dark" })}
                        className={`rounded-full px-3 py-1 ${data.theme.mode === "dark" ? "bg-neutral-900 text-white" : "bg-neutral-200"
                            }`}
                    >
                        Sombre
                    </button>
                </div>

                {/* Couleurs */}
                <div className="flex items-center gap-2">
                    <span className="font-semibold">Couleur :</span>
                    {COLORS.map((c) => (
                        <button
                            key={c}
                            onClick={() => updateTheme({ primaryColor: c })}
                            aria-label={`Couleur ${c}`}
                            className="h-6 w-6 rounded-full border-2"
                            style={{
                                backgroundColor: c,
                                borderColor: data.theme.primaryColor === c ? "#000" : "transparent",
                            }}
                        />
                    ))}
                </div>
            </div>

            {/* Formulaire + aperçu */}
            <div className="flex flex-col lg:flex-row">
                <aside className="w-full border-b border-neutral-300 bg-neutral-50 lg:h-[calc(100vh-57px)] lg:w-80 lg:shrink-0 lg:overflow-y-auto lg:border-b-0 lg:border-r">
                    <EditorForm data={data} onChange={setData} />
                </aside>

                <div className="flex-1">
                    {isAnimated ? (
                        <AnimatedTemplate key="animated" data={data} />
                    ) : (
                        <MinimalTemplate key="minimal" data={data} />
                    )}
                </div>
            </div>
        </div>
    );
}