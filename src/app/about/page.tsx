import type { Metadata } from "next";
import Link from "next/link";
import { Portrait } from "@/components/illustrations/Portrait";
import { PostcardPicture } from "@/components/illustrations/Postcard";
import { characters } from "@/content/characters";
import type { CharacterId } from "@/content/types";

export const metadata: Metadata = { title: "About this world" };

const cast: CharacterId[] = ["reporter", "pip", "finch", "marlow", "postmaster"];

export default function Page() {
  return (
    <article className="grain relative bg-paper pb-24">
      <PostcardPicture id="bellhaven" className="block h-[46dvh] min-h-72 w-full border-b-[3px] border-ink" />
      <div className="relative z-[2] mx-auto max-w-[1120px] px-5 sm:px-8">
        <header className="sheet relative -mt-24 max-w-3xl p-6 sm:p-10">
          <h1 className="text-4xl leading-tight sm:text-6xl">The world is a clue</h1>
          <p className="mt-4 text-xl leading-snug">An adventure for people who read the small print, open the wrong drawer, and ask one more question than is polite.</p>
        </header>

        <section className="mt-14">
          <h2 className="text-3xl sm:text-4xl">The people you will meet</h2>
          <ul className="mt-6 grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
            {cast.map((id, i) => (
              <li key={id} className={i % 2 ? "lg:mt-10" : ""}><Portrait id={id} className="w-full max-w-56 border-[2.5px] border-ink" decorative /><h3 className="mt-3 text-xl">{characters[id].name}</h3><p className="text-sm">{characters[id].role}</p><p className="mt-1 font-hand text-lg leading-snug">{characters[id].caption}</p></li>
            ))}
          </ul>
        </section>

        <div className="mt-16 grid gap-x-14 gap-y-10 text-lg leading-snug lg:grid-cols-2">
          <section><h2 className="text-3xl">Where it comes from</h2><p className="mt-3">It is made out of affection for European adventure comics of the middle of the last century, for travel posters, for school atlases, and for the kind of evening when it is raining and there is a good map.</p><p className="mt-3">Everyone and everywhere in it is invented for it. It is an independent work. It is not connected with, or endorsed by, the makers of any comic, film or series, and it uses none of their characters, drawings or music.</p></section>
          <section><h2 className="text-3xl">What is real</h2><p className="mt-3">The ciphers are real ciphers and the pendulums keep real time. The curves on the Professor’s glass are drawn from the same equations a physicist would use.</p><p className="mt-3">The signal on Mount Aldric is not real. Nobody has heard anything of the kind, there is no Mount Aldric, and the wind there is fictional as well.</p></section>
          <section><h2 className="text-3xl">Pictures and sound</h2><p className="mt-3">Every picture is drawn in code, line by line, for this project. The music and noises are made by your browser while you listen. There are no recordings in it, not even of the dog.</p><p className="mt-3">The lettering is set in Young Serif, Alegreya Sans, Patrick Hand and Special Elite, all used under open licences.</p></section>
          <section><h2 className="text-3xl">What it knows about you</h2><p className="mt-3">Your name, your notes, your theories and everything you do in the story stay in this browser. There are no accounts. You can tear up your journal from its <Link className="link" href="/journal">last page</Link>.</p><p className="mt-3">Visits are counted. Vercel, which hosts the site, records which page was opened, the page that led here, the rough location, and the kind of device and browser. It does this without cookies, and it does not learn who you are.</p></section>
          <section><h2 className="text-3xl">What is not finished</h2><p className="mt-3">The Amber Desert and the Clockwork Island can be seen from the <Link className="link" href="/atlas">atlas</Link> but not yet visited. The expeditions are being packed for.</p></section>
          <section><h2 className="text-3xl">If you are stuck</h2><p className="mt-3">Every picture can be explored with the Tab key, and every sound that carries a clue has a written version. If an investigation will not budge, check what you are assuming. If that fails, ask the dog.</p></section>
        </div>
      </div>
    </article>
  );
}
