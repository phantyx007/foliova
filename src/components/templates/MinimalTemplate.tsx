import { Portfolio } from "@/types/portfolio";
import { labels } from "@/lib/i18n";
import Watermark from "@/components/Watermark";

export default function MinimalTemplate({
    data,
    watermark = false,
}: {
    data: Portfolio;
    watermark?: boolean;
}) {
    const color = data.theme.primaryColor;
    const dark = data.theme.mode === "dark";
    const t = labels[data.language];

    return (
        <div
            className={dark ? "bg-neutral-950 text-neutral-100" : "bg-white text-neutral-900"}
            style={{ minHeight: "100vh" }}
        >
            <main className="mx-auto max-w-3xl px-6 py-16">
                {/* En-tête */}
                <header className="mb-16">
                    <h1 className="text-4xl font-bold sm:text-5xl">{data.fullName}</h1>
                    <p className="mt-2 text-xl font-medium" style={{ color }}>
                        {data.title}
                    </p>
                    {data.location && (
                        <p className="mt-1 text-sm opacity-60">{data.location}</p>
                    )}
                    <p className="mt-6 max-w-xl leading-relaxed opacity-80">{data.bio}</p>

                    <div className="mt-6 flex flex-wrap gap-3">
                        {data.contact.whatsapp && (
                            <a
                                href={`https://wa.me/${data.contact.whatsapp}`}
                                target="_blank"
                                rel="noreferrer"
                                className="rounded-full px-5 py-2 text-sm font-semibold text-white"
                                style={{ backgroundColor: color }}
                            >
                                {t.whatsapp}
                            </a>
                        )}
                        {data.contact.cvUrl && (
                            <a
                                href={data.contact.cvUrl}
                                className="rounded-full border px-5 py-2 text-sm font-semibold"
                                style={{ borderColor: color, color }}
                            >
                                {t.cv}
                            </a>
                        )}
                    </div>
                </header>

                {/* Compétences */}
                <section className="mb-16">
                    <h2 className="mb-4 text-2xl font-bold">{t.skills}</h2>
                    <div className="flex flex-wrap gap-2">
                        {data.skills.map((skill) => (
                            <span
                                key={skill}
                                className="rounded-full px-3 py-1 text-sm"
                                style={{ backgroundColor: `${color}20`, color }}
                            >
                                {skill}
                            </span>
                        ))}
                    </div>
                </section>

                {/* Projets */}
                <section className="mb-16">
                    <h2 className="mb-6 text-2xl font-bold">{t.projects}</h2>
                    <div className="grid gap-6 sm:grid-cols-2">
                        {data.projects.map((p) => (
                            <article
                                key={p.id}
                                className="rounded-xl border border-neutral-500/20 p-5"
                            >
                                <h3 className="text-lg font-semibold">{p.title}</h3>
                                <p className="mt-2 text-sm opacity-75">{p.description}</p>
                                <div className="mt-3 flex flex-wrap gap-2">
                                    {p.tags.map((tag) => (
                                        <span key={tag} className="text-xs opacity-60">
                                            #{tag}
                                        </span>
                                    ))}
                                </div>
                                <div className="mt-4 flex gap-4 text-sm font-medium" style={{ color }}>
                                    {p.link && <a href={p.link}>{t.viewProject}</a>}
                                    {p.repoUrl && <a href={p.repoUrl}>{t.code}</a>}
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                {/* Expériences */}
                {data.experiences.length > 0 && (
                    <section className="mb-16">
                        <h2 className="mb-6 text-2xl font-bold">{t.experiences}</h2>
                        <div className="space-y-6">
                            {data.experiences.map((e) => (
                                <div key={e.id}>
                                    <h3 className="font-semibold">
                                        {e.role} · {e.company}
                                    </h3>
                                    <p className="text-sm opacity-60">
                                        {e.startDate} → {e.endDate ?? t.ongoing}
                                    </p>
                                    {e.description && (
                                        <p className="mt-1 text-sm opacity-80">{e.description}</p>
                                    )}
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Formation */}
                {data.education.length > 0 && (
                    <section className="mb-16">
                        <h2 className="mb-6 text-2xl font-bold">{t.education}</h2>
                        <div className="space-y-4">
                            {data.education.map((ed) => (
                                <div key={ed.id}>
                                    <h3 className="font-semibold">{ed.degree}</h3>
                                    <p className="text-sm opacity-60">
                                        {ed.school} · {ed.startDate} → {ed.endDate ?? t.ongoing}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Réseaux */}
                <footer className="flex gap-4 border-t border-neutral-500/20 pt-6 text-sm">
                    {data.socials.map((s) => (
                        <a
                            key={s.platform}
                            href={s.url}
                            target="_blank"
                            rel="noreferrer"
                            className="capitalize underline"
                            style={{ color }}
                        >
                            {s.platform}
                        </a>
                    ))}
                </footer>
            </main>

            {watermark && <Watermark lang={data.language} />}
        </div>
    );
}