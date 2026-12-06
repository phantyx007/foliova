"use client";

import { useEffect, useState } from "react";
import MinimalTemplate from "@/components/templates/MinimalTemplate";
import AnimatedTemplate from "@/components/templates/AnimatedTemplate";
import EditorForm from "@/components/EditorForm";
import { supabase } from "@/lib/supabase";
import { ui } from "@/lib/i18n";
import { Portfolio } from "@/types/portfolio";

const COLORS = ["#6366f1", "#10b981", "#f43f5e", "#f59e0b", "#0ea5e9"];

type Status = "idle" | "loading" | "saving" | "saved" | "error";

type Props = {
    initial: Portfolio;
    userId: string;
    onSignOut: () => void;
};

export default function PortfolioPreview({ initial, userId, onSignOut }: Props) {
    const [data, setData] = useState<Portfolio>(initial);
    const [status, setStatus] = useState<Status>("loading");
    const u = ui[data.language];

    // Charger MON portfolio (s'il existe)
    useEffect(() => {
        const load = async () => {
            const { data: row, error } = await supabase
                .from("portfolios")
                .select("data")
                .eq("user_id", userId)
                .maybeSingle();

            if (error) {
                console.error(error);
                setStatus("error");
                return;
            }
            if (row) setData(row.data as Portfolio);
            setStatus("idle");
        };
        load();
    }, [userId]);

    // Enregistrer
    const save = async () => {
        setStatus("saving");
        const { error } = await supabase.from("portfolios").upsert(
            {
                user_id: userId,
                slug: data.slug,
                data,
                updated_at: new Date().toISOString(),
            },
            { onConflict: "user_id" }
        );

        if (error) {
            console.error(error);
            setStatus("error");
            return;
        }
        setStatus("saved");
        setTimeout(() => setStatus("idle"), 2000);
    };

    const updateTheme = (changes: Partial<Portfolio["theme"]>) => {
        setData((d) => ({ ...d, theme: { ...d.theme, ...changes } }));
    };

    const isAnimated = data.theme.template === "animated";

    const statusText = {
        idle: "",
        loading: u.loading,
        saving: u.saving,
        saved: u.saved,
        error: u.error,
    }[status];

    return (
        <div>
            {/* Barre de réglages */}
            <div className="sticky top-0 z-50 flex flex-wrap items-center gap-4 border-b border-neutral-300 bg-white/95 px-4 py-3 text-sm text-neutral-900 backdrop-blur">
                <div className="flex items-center gap-2">
                    <span className="font-semibold">{u.design}</span>
                    <button
                        onClick={() => updateTheme({ template: "minimal", animations: false })}
                        className={`rounded-full px-3 py-1 ${!isAnimated ? "bg-neutral-900 text-white" : "bg-neutral-200"
                            }`}
                    >
                        {u.classic}
                    </button>
                    <button
                        onClick={() => updateTheme({ template: "animated", animations: true })}
                        className={`rounded-full px-3 py-1 ${isAnimated ? "bg-neutral-900 text-white" : "bg-neutral-200"
                            }`}
                    >
                        {u.animated}
                    </button>
                </div>

                <div className="flex items-center gap-2">
                    <span className="font-semibold">{u.mode}</span>
                    <button
                        onClick={() => updateTheme({ mode: "light" })}
                        className={`rounded-full px-3 py-1 ${data.theme.mode === "light" ? "bg-neutral-900 text-white" : "bg-neutral-200"
                            }`}
                    >
                        {u.light}
                    </button>
                    <button
                        onClick={() => updateTheme({ mode: "dark" })}
                        className={`rounded-full px-3 py-1 ${data.theme.mode === "dark" ? "bg-neutral-900 text-white" : "bg-neutral-200"
                            }`}
                    >
                        {u.dark}
                    </button>
                </div>

                <div className="flex items-center gap-2">
                    <span className="font-semibold">{u.color}</span>
                    {COLORS.map((c) => (
                        <button
                            key={c}
                            onClick={() => updateTheme({ primaryColor: c })}
                            aria-label={`Color ${c}`}
                            className="h-6 w-6 rounded-full border-2"
                            style={{
                                backgroundColor: c,
                                borderColor: data.theme.primaryColor === c ? "#000" : "transparent",
                            }}
                        />
                    ))}
                </div>

                {/* Langue du portfolio */}
                <div className="flex items-center gap-2">
                    <span className="font-semibold">{u.language}</span>
                    {(["fr", "en"] as const).map((l) => (
                        <button
                            key={l}
                            onClick={() => setData((d) => ({ ...d, language: l }))}
                            className={`rounded-full px-3 py-1 uppercase ${data.language === l ? "bg-neutral-900 text-white" : "bg-neutral-200"
                                }`}
                        >
                            {l}
                        </button>
                    ))}
                </div>

                {/* Enregistrer + déconnexion */}
                <div className="ml-auto flex items-center gap-3">
                    <span className="text-xs opacity-70">{statusText}</span>
                    <button
                        onClick={save}
                        disabled={status === "loading" || status === "saving"}
                        className="rounded-full bg-indigo-600 px-4 py-1.5 font-semibold text-white disabled:opacity-50"
                    >
                        {u.save}
                    </button>
                    <button
                        onClick={onSignOut}
                        className="rounded-full bg-neutral-200 px-3 py-1.5 font-semibold"
                    >
                        {u.signOut}
                    </button>
                </div>
            </div>

            {/* Formulaire + aperçu */}
            <div className="flex flex-col lg:flex-row">
                <aside
                    spellCheck={false}
                    autoCapitalize="off"
                    autoCorrect="off"
                    className="w-full border-b border-neutral-300 bg-neutral-50 lg:h-[calc(100vh-57px)] lg:w-80 lg:shrink-0 lg:overflow-y-auto lg:border-b-0 lg:border-r"
                >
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