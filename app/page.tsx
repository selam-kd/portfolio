import Hero from "@/components/Hero";
import Projects from "@/components/Projects";

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-20 sm:py-28">
      <Hero />
      <Projects />
      <footer className="mt-24 border-t border-white/10 pt-8 text-sm text-haze">
        <p>© {new Date().getFullYear()} Selam Ararsa. Built with Next.js &amp; Tailwind.</p>
      </footer>
    </main>
  );
}