export default function Watermark({ lang }: { lang: "fr" | "en" }) {
    return (
        <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="fixed bottom-4 right-4 z-40 rounded-full bg-black/80 px-4 py-2 text-xs font-semibold text-white shadow-lg"
        >
            {lang === "fr" ? "Fait avec Foliova" : "Made with Foliova"}
        </a>
    );
}