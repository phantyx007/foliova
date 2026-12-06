"use client";

import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";
import AuthForm from "@/components/AuthForm";
import PortfolioPreview from "@/components/PortfolioPreview";
import ProfessionPicker from "@/components/ProfessionPicker";
import { createFromStarterLang } from "@/data/starters";
import { Portfolio } from "@/types/portfolio";

type Step = "checking" | "picking" | "ready" | "error";

function SignedIn({ session }: { session: Session }) {
    const userId = session.user.id;
    const [step, setStep] = useState<Step>("checking");
    const [initial, setInitial] = useState<Portfolio | null>(null);

    const signOut = () => supabase.auth.signOut();

    // L'utilisateur a-t-il déjà un portfolio enregistré ?
    useEffect(() => {
        const check = async () => {
            const { data: row, error } = await supabase
                .from("portfolios")
                .select("data")
                .eq("user_id", userId)
                .maybeSingle();

            if (error) {
                console.error(error);
                setStep("error");
                return;
            }
            if (row) {
                setInitial(row.data as Portfolio);
                setStep("ready");
            } else {
                setStep("picking");
            }
        };
        check();
    }, [userId]);

    if (step === "checking") {
        return (
            <div className="flex min-h-screen items-center justify-center text-neutral-600">
                Chargement…
            </div>
        );
    }

    if (step === "error") {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center gap-3 text-neutral-700">
                <p>Impossible de charger ton portfolio (voir la console).</p>
                <button
                    onClick={signOut}
                    className="rounded-full bg-neutral-200 px-4 py-2 text-sm font-semibold"
                >
                    Déconnexion
                </button>
            </div>
        );
    }

    if (step === "picking") {
        return (
            <ProfessionPicker
                onSignOut={signOut}
                onPick={(starter, lang) => {
                    setInitial(createFromStarterLang(starter, userId, lang));
                    setStep("ready");
                }}
            />
        );
    }

    return (
        <PortfolioPreview
            key={userId}
            userId={userId}
            initial={initial as Portfolio}
            onSignOut={signOut}
        />
    );
}

export default function AuthGate() {
    const [session, setSession] = useState<Session | null>(null);
    const [ready, setReady] = useState(false);

    useEffect(() => {
        supabase.auth.getSession().then(({ data }) => {
            setSession(data.session);
            setReady(true);
        });

        const { data: listener } = supabase.auth.onAuthStateChange(
            (_event, newSession) => setSession(newSession)
        );

        return () => listener.subscription.unsubscribe();
    }, []);

    if (!ready) {
        return (
            <div className="flex min-h-screen items-center justify-center text-neutral-600">
                Chargement…
            </div>
        );
    }

    if (!session) return <AuthForm />;

    return <SignedIn key={session.user.id} session={session} />;
}