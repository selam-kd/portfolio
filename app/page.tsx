import Hero from "@/components/Hero";
import Projects from "@/components/Projects";

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-20 sm:py-28">
      <Hero />
      <Projects />
      <footer className="mt-24 border-t border-[var(--border)] pt-8 text-sm text-[var(--muted)]">
        <p>© {new Date().getFullYear()} Selam Ararsa. Built with Next.js & Tailwind.</p>
      </footer>
    </main>
  );
}
