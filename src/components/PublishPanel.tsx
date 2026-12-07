"use client";

import { useState } from "react";
import { Lang } from "@/lib/i18n";
import { normalizeSlug } from "@/lib/slug";

const text = {
    fr: {
        title: "Publication",
        slugLabel: "Ton pseudo (ton lien)",
        publish: "Publier mon portfolio",
        unpublish: "Dépublier",
        wait: "Patiente…",
        live: "En ligne ✓",
        offline: "Hors ligne (privé)",
        copy: "Copier le lien",
        copied: "Lien copié ✓",
        open: "Ouvrir",
        short: "3 à 30 caractères : lettres minuscules, chiffres et tirets.",
        reserved: "Ce pseudo est réservé, choisis-en un autre.",
        taken: "Ce pseudo est déjà pris, choisis-en un autre.",
        error: "Une erreur est survenue (voir la console).",
        animatedLocked:
            "Le design animé n'est pas inclus dans l'offre Gratuit. Passé en classique, clique de nouveau sur Publier.",
    },
    en: {
        title: "Publishing",
        slugLabel: "Your username (your link)",
        publish: "Publish my portfolio",
        unpublish: "Unpublish",
        wait: "Please wait…",
        live: "Live ✓",
        offline: "Offline (private)",
        copy: "Copy link",
        copied: "Link copied ✓",
        open: "Open",
        short: "3 to 30 characters: lowercase letters, numbers and hyphens.",
        reserved: "This username is reserved, pick another one.",
        taken: "This username is already taken, pick another one.",
        error: "Something went wrong (see console).",
        animatedLocked:
            "The animated design is not included in the Free plan. Switched to classic, click Publish again.",
    },
};

type Props = {
    lang: Lang;
    slug: string;
    onSlugChange: (slug: string) => void;
    published: boolean;
    busy: boolean;
    issue: string;
    onToggle: () => void;
};

export default function PublishPanel({
    lang,
    slug,
    onSlugChange,
    published,
    busy,
    issue,
    onToggle,
}: Props) {
    const t = text[lang];
    const [copied, setCopied] = useState(false);

    const url = `${window.location.origin}/${slug}`;

    const copy = async () => {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const issueText =
        issue === "short" ||
            issue === "reserved" ||
            issue === "taken" ||
            issue === "error" ||
            issue === "animatedLocked"
            ? t[issue]
            : "";

    return (
        <div className="space-y-3 border-b border-neutral-300 bg-white p-4 text-neutral-900">
            <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold">{t.title}</h2>
                <span
                    className={`rounded-full px-2 py-0.5 text-xs font-semibold ${published ? "bg-green-100 text-green-700" : "bg-neutral-200"
                        }`}
                >
                    {published ? t.live : t.offline}
                </span>
            </div>

            <label className="block text-sm font-medium">
                {t.slugLabel}
                <input
                    className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-500"
                    value={slug}
                    onChange={(e) => onSlugChange(normalizeSlug(e.target.value))}
                />
            </label>

            <p className="break-all text-xs opacity-60">{url}</p>

            {issueText && <p className="text-xs text-red-600">{issueText}</p>}

            <button
                onClick={onToggle}
                disabled={busy}
                className={`w-full rounded-full py-2 text-sm font-semibold disabled:opacity-50 ${published ? "bg-neutral-200 text-neutral-900" : "bg-indigo-600 text-white"
                    }`}
            >
                {busy ? t.wait : published ? t.unpublish : t.publish}
            </button>

            {published && (
                <div className="flex gap-2">
                    <button
                        onClick={copy}
                        className="flex-1 rounded-full bg-neutral-900 py-2 text-sm font-semibold text-white"
                    >
                        {copied ? t.copied : t.copy}
                    </button>
                    <a
                        href={url}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full bg-neutral-200 px-4 py-2 text-sm font-semibold"
                    >
                        {t.open}
                    </a>
                </div>
            )}
        </div>
    );
}