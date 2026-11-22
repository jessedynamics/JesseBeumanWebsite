import type { Metadata } from "next";
import Link from "next/link";
import { FeatureShowcase } from "@/components/games/FeatureShowcase";
import { RegionBreak } from "@/components/games/SiteChrome";
import { SuguruBoard, TryPuzzleButton } from "@/components/games/SuguruBoard";
import { SUGURU_FEATURES, SUGURU_STORES } from "@/data/games";

const TITLE = "Suguru Puzzle Game: Offline Number Logic";
const DESCRIPTION =
  "Suguru, also known as Tectonic, is an offline number logic puzzle with 1,200 levels, 40 chapters, a daily puzzle, five languages and hints that teach. Free, no account.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/suguru" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/suguru" },
};

const faq: { q: string; a: string }[] = [
  {
    q: "What is Suguru?",
    a: "A logic puzzle from Japan, invented by Naoki Inaba. In the Netherlands, Belgium and Germany it's often called Tectonic, and you may also see Number Blocks. The grid is split into shapes, and you fill each one with 1 up to its size. The same number may never touch itself, not even diagonally.",
  },
  {
    q: "How do I start a Suguru puzzle?",
    a: "Look at the one-cell and two-cell shapes first. A one-cell shape is always 1. Then use the touching rule: a number rules itself out of every cell around it, diagonals included. The app also starts with a short interactive tutorial on your first launch.",
  },
  {
    q: "How many levels are in Suguru?",
    a: "There are 1,200 levels across four difficulties—300 each in Easy, Medium, Hard and Expert—plus 40 chapters with a grand final and a fresh daily puzzle every day.",
  },
  {
    q: "Which languages does it support?",
    a: "English, Dutch (Nederlands), Spanish (Español), German (Deutsch) and French (Français), including all teaching hints. You can switch languages at any time in Settings.",
  },
  {
    q: "Does it work offline?",
    a: "Yes. Every level, every chapter, the daily puzzle and the hints work without a connection, and you don't need an account.",
  },
  { q: "Where can I get it?", a: SUGURU_STORES },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": ["VideoGame", "MobileApplication"],
    name: "Suguru",
    alternateName: ["Tectonic", "Number Blocks"],
    description:
      "A number logic puzzle. Fill each shape with 1 up to its size, and keep the same number from touching itself. 1,200 levels, 40 chapters, a daily puzzle, five languages and hints that teach. Plays offline.",
    url: "https://jessebeuman.com/suguru",
    image: "https://jessebeuman.com/images/suguru-icon.png",
    applicationCategory: "GameApplication",
    genre: "Puzzle",
    gamePlatform: ["Android", "Windows"],
    operatingSystem: "Android, Windows",
    inLanguage: ["en", "nl", "es", "de", "fr"],
    author: { "@type": "Person", name: "Jesse Beuman" },
    offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  },
];

export default function SuguruPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <section className="hero">
        <div className="wrap">
          <div className="hero-text">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="hero-icon" src="/images/suguru-icon.png" alt="Suguru app icon" width={88} height={88} />
            <h1>Suguru: fill the shapes, keep the twins apart.</h1>
            <p className="lead">
              1,200 levels across four difficulties, 40 chapters with a grand final, a daily puzzle and hints that teach
              you the trick instead of giving the answer away. Plays offline, with no account.
            </p>
            <div className="btns">
              <TryPuzzleButton>Try a puzzle</TryPuzzleButton>
              <a className="btn btn-plain" href="#features">
                Watch features
              </a>
              <Link className="btn btn-plain" href="/suguru/how-to-play">
                Read the rules
              </Link>
            </div>
            <p className="soon">{SUGURU_STORES}</p>
          </div>
          <SuguruBoard />
        </div>
      </section>

      <RegionBreak />

      <section>
        <div className="wrap">
          <h2 style={{ marginBottom: 20 }}>Three rules. That&apos;s the whole game.</h2>
          <div className="rules">
            <div className="rule">
              <div className="mini">
                <span className="ok">1</span>
                <span className="ok">2</span>
                <span className="ok">3</span>
              </div>
              <p>
                <strong>Count up</strong>A shape of three cells holds 1, 2 and 3. A shape of five holds 1 to 5.
              </p>
            </div>
            <div className="rule">
              <div className="mini">
                <span className="x">2</span>
                <span>1</span>
                <span></span>
                <span></span>
                <span className="x">2</span>
                <span></span>
              </div>
              <p>
                <strong>No touching twins</strong>The same number can&apos;t sit next to itself, not even diagonally.
              </p>
            </div>
            <div className="rule">
              <div className="mini">
                <span>?</span>
                <span>?</span>
                <span>?</span>
              </div>
              <p>
                <strong>Never guess</strong>Each puzzle has one answer. If you&apos;re stuck, there is always a next
                step you can find.
              </p>
            </div>
          </div>
        </div>
      </section>

      <FeatureShowcase
        id="features"
        heading="See it in action"
        intro="Pick a feature to watch a short clip straight from the app."
        features={SUGURU_FEATURES}
      />

      <section>
        <div className="wrap inside">
          <h2>What&apos;s in the box</h2>
          <ul>
            <li>
              <b>1,200 levels</b>
              <span>300 each in Easy, Medium, Hard and Expert, ordered gentle first, with one-tap Continue.</span>
            </li>
            <li>
              <b>40 chapters</b>
              <span>Ten chapters per difficulty. Solving levels reveals hidden digits of each chapter&apos;s final—and opens locks in the grand final.</span>
            </li>
            <li>
              <b>Daily puzzle</b>
              <span>A fresh puzzle every day with a forgiving streak: missing a single day won&apos;t wipe it.</span>
            </li>
            <li>
              <b>Hints that teach</b>
              <span>Shows the cells involved, names the technique and steps through the logic before placing a digit.</span>
            </li>
            <li>
              <b>Built-in tutorial</b>
              <span>A short guided walkthrough on first launch, plus a how-to-play screen whenever you want a refresher.</span>
            </li>
            <li>
              <b>Five languages</b>
              <span>English, Nederlands, Español, Deutsch and Français—with translated hints in every one.</span>
            </li>
            <li>
              <b>Play your way</b>
              <span>
                12 calm themes, three text sizes, cell-first or number-first input, optional Fill notes, three error
                modes, sideways play with rotatable boards and multiple saves at once.
              </span>
            </li>
            <li>
              <b>Anywhere</b>
              <span>No sign-in and no connection needed. Your progress stays on your device.</span>
            </li>
          </ul>
        </div>
      </section>

      <RegionBreak flip />

      <section>
        <div className="wrap">
          <div className="faq" id="faq">
            <h2>Questions</h2>
            {faq.map(({ q, a }, i) => (
              <details key={q} open={i === 0}>
                <summary>{q}</summary>
                <p>
                  {a}
                  {i === 1 && (
                    <>
                      {" "}
                      <Link href="/suguru/how-to-play">Read the full rules and tips</Link>.
                    </>
                  )}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
