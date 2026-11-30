import { profile } from "@/data/profile";
import myPicture from "../me.jpg"
import Image from "next/image";
export default function Hero() {
  return (
    <header>
      <div className="w-full flex flex-col md:flex-between ">
        <Image alt="my picture" src={myPicture} className={"w-20 h-20 rounded-full mb-4"} />
        <div>

        </div>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {profile.name}
        </h1>
        <p className="mt-2 text-lg text-[var(--muted)]">{profile.title}</p>
        <div className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-[var(--foreground)]">
          {profile.bio.split("\n").map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </div>

      <nav className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
        {profile.links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="text-[var(--muted)] underline-offset-4 transition-colors hover:text-[var(--accent)] hover:underline"
            target={link.href.startsWith("http") ? "_blank" : undefined}
            rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
