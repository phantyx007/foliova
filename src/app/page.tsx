import Link from "next/link";
import { LIMITS, PLAN_ORDER, formatPrice } from "@/lib/plans";
const CONTACT = {
  whatsapp: "22893817476",
  email: "rioxconstant06@gmail.com",
};

const problems = [
  {
    title: "Pas de portfolio = invisible",
    text: "Un recruteur ou un client cherche ton travail en ligne. Sans lien à montrer, tu perds des opportunités.",
  },
  {
    title: "Créer un site est compliqué",
    text: "Coder un site, trouver un hébergement, choisir un design : ça prend des semaines quand on débute.",
  },
  {
    title: "Les outils étrangers sont chers",
    text: "Beaucoup demandent une carte bancaire internationale et un abonnement en dollars.",
  },
];

const steps = [
  { n: "1", title: "Crée ton compte", text: "Inscription rapide avec ton email." },
  { n: "2", title: "Choisis ton métier", text: "Ton portfolio démarre avec un modèle adapté." },
  { n: "3", title: "Personnalise", text: "Modifie tes textes, projets, couleurs et vois le résultat en direct." },
  { n: "4", title: "Publie", text: "Tu obtiens ton lien à envoyer sur WhatsApp." },
];

const features = [
  { emoji: "⚡", title: "Prêt en 5 minutes", text: "Des modèles de départ par métier, plus besoin de partir de zéro." },
  { emoji: "🎬", title: "Animé ou classique", text: "Choisis un design sobre ou avec des animations, en un clic." },
  { emoji: "🎨", title: "Tes couleurs", text: "Mode clair ou sombre et plusieurs couleurs pour ton style." },
  { emoji: "🌍", title: "Français et anglais", text: "Présente ton portfolio dans la langue de tes recruteurs." },
  { emoji: "💬", title: "Bouton WhatsApp", text: "Les clients te contactent directement, comme ils en ont l'habitude." },
  { emoji: "🔗", title: "Ton lien personnel", text: "Un lien court à mettre sur ton CV, LinkedIn ou tes statuts." },
];

const audiences = [
  { emoji: "💻", title: "Développeurs juniors", text: "Montre tes projets, ta stack et ton GitHub." },
  { emoji: "🎨", title: "Designers", text: "Présente tes réalisations avec un style visuel soigné." },
  { emoji: "🎓", title: "Étudiants", text: "Mets en avant ton parcours, tes stages et tes compétences." },
  { emoji: "📸", title: "Créatifs", text: "Photo, vidéo, musique : raconte ton univers." },
];

const faqs = [
  {
    q: "Foliova est-il vraiment gratuit ?",
    a: "Tu peux créer et publier ton portfolio gratuitement. Une offre Pro (designs animés, sans mention Foliova, domaine personnalisé) arrive bientôt, à un prix adapté aux étudiants.",
  },
  {
    q: "Dois-je savoir coder ?",
    a: "Non. Tu remplis un formulaire et le portfolio se construit tout seul sous tes yeux.",
  },
  {
    q: "Comment mes clients me contactent-ils ?",
    a: "Ton portfolio affiche un bouton WhatsApp et ton CV à télécharger, ainsi que tes liens GitHub, LinkedIn et autres réseaux.",
  },
  {
    q: "Puis-je modifier mon portfolio après l'avoir publié ?",
    a: "Oui, à tout moment. Tu modifies, tu cliques sur Enregistrer, et ton lien est mis à jour.",
  },
  {
    q: "Mon portfolio est-il visible par tout le monde ?",
    a: "Seulement si tu le publies. Tant que tu ne cliques pas sur Publier, il reste privé. Tu peux aussi le dépublier à tout moment.",
  },
  {
    q: "Puis-je payer avec Mobile Money ?",
    a: "Le paiement par Mobile Money (Moov Money, T-Money et autres) est en préparation pour l'offre Pro.",
  },
  {
    q: "Mes données sont-elles protégées ?",
    a: "Chaque compte ne peut modifier que son propre portfolio. Tu peux supprimer ou dépublier ton portfolio quand tu veux.",
  },
];

const nav = [
  { href: "#fonctionnement", label: "Fonctionnement" },
  { href: "#fonctionnalites", label: "Fonctionnalités" },
  { href: "#prix", label: "Prix" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

function CTA({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/app"
      className={`inline-block rounded-full bg-indigo-600 px-8 py-4 text-lg font-semibold text-white transition hover:bg-indigo-500 ${className}`}
    >
      Créer mon portfolio
    </Link>
  );
}

function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <h2 className="text-3xl font-bold sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-3 text-neutral-400">{subtitle}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <div className="bg-neutral-950 text-white">
      {/* Menu */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-neutral-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="text-xl font-bold">
            Foliova
          </a>
          <nav className="hidden gap-6 text-sm text-neutral-300 md:flex">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="hover:text-white">
                {item.label}
              </a>
            ))}
          </nav>
          <Link
            href="/app"
            className="rounded-full bg-indigo-600 px-5 py-2 text-sm font-semibold hover:bg-indigo-500"
          >
            Commencer
          </Link>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="mx-auto max-w-4xl px-6 py-24 text-center sm:py-32">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-indigo-400">
            Pour les développeurs, designers, étudiants et créatifs
          </p>
          <h1 className="text-4xl font-bold leading-tight sm:text-6xl">
            Crée ton portfolio professionnel en 5 minutes.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-neutral-400">
            Choisis ton métier, personnalise, publie. Tu obtiens un lien à
            envoyer sur WhatsApp, sur ton CV ou sur LinkedIn.
          </p>
          <div className="mt-10">
            <CTA />
          </div>
          <p className="mt-4 text-sm text-neutral-500">
            Gratuit pour commencer. Aucune connaissance en code nécessaire.
          </p>
        </section>

        {/* À quoi ça sert */}
        <section className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20">
          <SectionTitle
            title="Pourquoi un portfolio ?"
            subtitle="C'est la première chose que regardent les recruteurs et les clients."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {problems.map((p) => (
              <div key={p.title} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm text-neutral-400">{p.text}</p>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-10 max-w-2xl text-center text-lg text-neutral-300">
            <span className="font-semibold text-white">Foliova règle ça :</span>{" "}
            tu remplis un formulaire, et ton portfolio est en ligne, rapide, joli
            et adapté à ton métier.
          </p>
        </section>

        {/* Comment ça marche */}
        <section id="fonctionnement" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20">
          <SectionTitle title="Comment ça marche" subtitle="Quatre étapes, aucune compétence technique." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <div key={s.n} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 font-bold">
                  {s.n}
                </div>
                <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-neutral-400">{s.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Fonctionnalités */}
        <section id="fonctionnalites" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20">
          <SectionTitle title="Ce que tu obtiens" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div key={f.title} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <div className="text-3xl">{f.emoji}</div>
                <h3 className="mt-3 text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-neutral-400">{f.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Pour qui */}
        <section className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20">
          <SectionTitle title="Pour qui ?" subtitle="Un modèle de départ adapté à chaque métier." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {audiences.map((a) => (
              <div key={a.title} className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center">
                <div className="text-4xl">{a.emoji}</div>
                <h3 className="mt-3 text-lg font-semibold">{a.title}</h3>
                <p className="mt-2 text-sm text-neutral-400">{a.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Prix */}
        <section id="prix" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20">
          <SectionTitle
            title="Une offre pour chaque besoin"
            subtitle="Commence gratuitement, passe à l'offre supérieure quand tu en as besoin."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PLAN_ORDER.map((id) => {
              const p = LIMITS[id];
              const highlight = id === "pro";
              return (
                <div
                  key={id}
                  className={`flex flex-col rounded-2xl p-6 ${highlight
                      ? "border-2 border-indigo-500 bg-indigo-500/10"
                      : "border border-white/10 bg-white/5"
                    }`}
                >
                  <h3 className="text-xl font-bold">{p.label}</h3>
                  <p className="mt-1 min-h-10 text-sm text-neutral-400">
                    {p.audience}
                  </p>
                  <p className="mt-4 text-3xl font-bold">
                    {formatPrice(p.priceMonthly)}
                  </p>
                  {p.priceMonthly > 0 && (
                    <p className="text-sm text-neutral-500">par mois</p>
                  )}
                  <ul className="mt-5 flex-1 space-y-2 text-sm text-neutral-300">
                    <li>✓ Jusqu'à {p.maxProjects} projets</li>
                    <li>✓ Lien public à partager</li>
                    <li>
                      {p.animated
                        ? "✓ Designs animés"
                        : "✗ Design classique uniquement"}
                    </li>
                    <li>
                      {p.watermark
                        ? "✗ Mention « Fait avec Foliova » affichée"
                        : "✓ Sans mention Foliova"}
                    </li>
                  </ul>
                  {id === "free" ? (
                    <Link
                      href="/app"
                      className="mt-6 block rounded-full bg-white/10 py-3 text-center font-semibold hover:bg-white/20"
                    >
                      Commencer gratuitement
                    </Link>
                  ) : (
                    <a
                      href={`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(
                        `Bonjour, je veux être prévenu du lancement de l'offre ${p.label}.`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-6 block rounded-full bg-indigo-600 py-3 text-center font-semibold hover:bg-indigo-500"
                    >
                      Être prévenu
                    </a>
                  )}
                </div>
              );
            })}
          </div>
          <p className="mt-8 text-center text-sm text-neutral-500">
            Paiement par Mobile Money bientôt disponible. Tu es une association
            ou une entreprise ? Écris-nous, on adaptera l'offre à ton équipe.
          </p>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-3xl scroll-mt-20 px-6 py-20">
          <SectionTitle title="Questions fréquentes" />
          <div className="space-y-3">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="group rounded-xl border border-white/10 bg-white/5 p-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between font-semibold">
                  {f.q}
                  <span className="ml-4 text-indigo-400 transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm text-neutral-400">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mx-auto max-w-3xl scroll-mt-20 px-6 py-20 text-center">
          <SectionTitle
            title="Une question ? Écris-nous"
            subtitle="Nous répondons en général dans la journée."
          />
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={`https://wa.me/${CONTACT.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="w-full rounded-full bg-green-600 px-8 py-3 font-semibold hover:bg-green-500 sm:w-auto"
            >
              WhatsApp
            </a>
            <a
              href={`mailto:${CONTACT.email}`}
              className="w-full rounded-full bg-white/10 px-8 py-3 font-semibold hover:bg-white/20 sm:w-auto"
            >
              {CONTACT.email}
            </a>
          </div>
        </section>

        {/* Appel final */}
        <section className="mx-auto max-w-4xl px-6 py-24 text-center">
          <h2 className="text-3xl font-bold sm:text-5xl">
            Prêt à montrer ton travail ?
          </h2>
          <p className="mt-4 text-neutral-400">
            Ton portfolio peut être en ligne dans 5 minutes.
          </p>
          <div className="mt-8">
            <CTA />
          </div>
        </section>
      </main>

      {/* Pied de page */}
      <footer className="border-t border-white/10 px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-neutral-500 sm:flex-row">
          <p>© 2026 Foliova. Tous droits réservés.</p>
          <div className="flex gap-6">
            <a href="#faq" className="hover:text-white">FAQ</a>
            <a href="#contact" className="hover:text-white">Contact</a>
            <Link href="/app" className="hover:text-white">Connexion</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}