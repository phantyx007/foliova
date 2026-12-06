"use client";

import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";
import AuthForm from "@/components/AuthForm";
import PortfolioPreview from "@/components/PortfolioPreview";
import { demoPortfolio } from "@/data/demo";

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

    const userId = session.user.id;

    return (
        <PortfolioPreview
            key={userId}
            userId={userId}
            initial={{ ...demoPortfolio, slug: `user-${userId.slice(0, 8)}` }}
            onSignOut={() => supabase.auth.signOut()}
        />
    );
}