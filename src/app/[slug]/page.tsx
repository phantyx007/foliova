import { Suspense } from "react";
import { notFound } from "next/navigation";
import { supabase } from "@/lib/supabase";
import MinimalTemplate from "@/components/templates/MinimalTemplate";
import AnimatedTemplate from "@/components/templates/AnimatedTemplate";
import { Portfolio } from "@/types/portfolio";

async function PublicPortfolio({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;

    const { data: row } = await supabase
        .from("portfolios")
        .select("data")
        .eq("slug", slug)
        .eq("published", true)
        .maybeSingle();

    if (!row) notFound();

    const data = row.data as Portfolio;

    return data.theme.template === "animated" ? (
        <AnimatedTemplate data={data} />
    ) : (
        <MinimalTemplate data={data} />
    );
}

export default function Page({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    return (
        <Suspense
            fallback={
                <div className="flex min-h-screen items-center justify-center text-neutral-600">
                    Chargement…
                </div>
            }
        >
            <PublicPortfolio params={params} />
        </Suspense>
    );
}