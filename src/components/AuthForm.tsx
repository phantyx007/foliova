"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

const inputClass =
    "w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 outline-none focus:border-indigo-500";

export default function AuthForm() {
    const [mode, setMode] = useState<"login" | "signup">("login");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setMessage("");

        if (mode === "signup") {
            const { data, error } = await supabase.auth.signUp({ email, password });
            if (error) setMessage(error.message);
            else if (!data.session)
                setMessage(
                    "Compte créé. Vérifie ta boîte mail pour confirmer ton adresse, puis connecte-toi."
                );
        } else {
            const { error } = await supabase.auth.signInWithPassword({
                email,
                password,
            });
            if (error) setMessage(error.message);
        }

        setLoading(false);
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-neutral-50 p-4">
            <form
                onSubmit={submit}
                className="w-full max-w-sm space-y-4 rounded-2xl border border-neutral-200 bg-white p-6 text-neutral-900 shadow-sm"
            >
                <h1 className="text-2xl font-bold">Foliova</h1>
                <p className="text-sm opacity-70">
                    {mode === "login"
                        ? "Connecte-toi pour modifier ton portfolio."
                        : "Crée ton compte pour construire ton portfolio."}
                </p>

                <label className="block text-sm font-medium">
                    Email
                    <input
                        type="email"
                        required
                        className={inputClass}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </label>

                <label className="block text-sm font-medium">
                    Mot de passe (6 caractères minimum)
                    <input
                        type="password"
                        required
                        minLength={6}
                        className={inputClass}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </label>

                {message && <p className="text-sm text-red-600">{message}</p>}

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-full bg-indigo-600 py-2 font-semibold text-white disabled:opacity-50"
                >
                    {loading
                        ? "Patiente…"
                        : mode === "login"
                            ? "Se connecter"
                            : "Créer mon compte"}
                </button>

                <button
                    type="button"
                    onClick={() => {
                        setMode(mode === "login" ? "signup" : "login");
                        setMessage("");
                    }}
                    className="w-full text-sm text-indigo-600 underline"
                >
                    {mode === "login"
                        ? "Pas de compte ? Inscris-toi"
                        : "Déjà un compte ? Connecte-toi"}
                </button>
            </form>
        </div>
    );
}