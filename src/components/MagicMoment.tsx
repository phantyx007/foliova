"use client";

import { useState } from "react";
import { Lang } from "@/lib/i18n";
import { CONTACT_WHATSAPP } from "@/lib/plans";

const text = {
    fr: {
        title: "Ton portfolio est en ligne 🎉",
        sub: "Envoie ton lien à un recruteur ou à un client dès maintenant.",
        copy: "Copier le lien",
        copied: "Lien copié ✓",
        share: "Partager sur WhatsApp",
        shareMsg: "Voici mon portfolio :",
        open: "Voir mon portfolio",
        proTitle: "Passe à l'offre supérieure",
        proText:
            "Designs animés, plus de projets et sans mention Foliova selon l'offre.",
        proBtn: "Voir les offres",
        proMsg: "Bonjour, je veux passer à une offre Foliova.",
        close: "Plus tard",
    },
    en: {
        title: "Your portfolio is live 🎉",
        sub: "Send your link to a recruiter or a client right now.",
        copy: "Copy link",
        copied: "Link copied ✓",
        share: "Share on WhatsApp",
        shareMsg: "Here is my portfolio:",
        open: "View my portfolio",
        proTitle: "Upgrade your plan",
        proText:
            "Animated designs, more projects and no Foliova badge, depending on the plan.",
        proBtn: "See the plans",
        proMsg: "Hello, I want to upgrade my Foliova plan.",
        close: "Later",
    },
};

type Props = {
    lang: Lang;
    url: string;
    showPro: boolean;
    onClose: () => void;
};

export default function MagicMoment({ lang, url, showPro, onClose }: Props) {
    const t = text[lang];
    const [copied, setCopied] = useState(false);

    const copy = async () => {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4">
            <div className="w-full max-w-md space-y-5 rounded-2xl bg-white p-6 text-neutral-900 shadow-xl">
                <div className="text-center">
                    <h2 className="text-2xl font-bold">{t.title}</h2>
                    <p className="mt-2 text-sm opacity-70">{t.sub}</p>
                </div>

                <p className="break-all rounded-lg bg-neutral-100 p-3 text-center text-sm font-medium">
                    {url}
                </p>

                <div className="space-y-2">
                    <a
                        href={`https://wa.me/?text=${encodeURIComponent(`${t.shareMsg} ${url}`)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="block rounded-full bg-green-600 py-3 text-center font-semibold text-white"
                    >
                        {t.share}
                    </a>
                    <div className="flex gap-2">
                        <button
                            onClick={copy}
                            className="flex-1 rounded-full bg-neutral-900 py-3 font-semibold text-white"
                        >
                            {copied ? t.copied : t.copy}
                        </button>
                        <a
                            href={url}
                            target="_blank"
                            rel="noreferrer"
                            className="flex-1 rounded-full bg-neutral-200 py-3 text-center font-semibold"
                        >
                            {t.open}
                        </a>
                    </div>
                </div>

                {showPro && (
                    <div className="rounded-xl border-2 border-indigo-500 bg-indigo-50 p-4">
                        <h3 className="font-bold">{t.proTitle}</h3>
                        <p className="mt-1 text-sm opacity-80">{t.proText}</p>
                        <a
                            href={`https://wa.me/${CONTACT_WHATSAPP}?text=${encodeURIComponent(t.proMsg)}`}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-3 block rounded-full bg-indigo-600 py-2.5 text-center font-semibold text-white"
                        >
                            {t.proBtn}
                        </a>
                    </div>
                )}

                <button onClick={onClose} className="w-full text-sm underline opacity-60">
                    {t.close}
                </button>
            </div>
        </div>
    );
}