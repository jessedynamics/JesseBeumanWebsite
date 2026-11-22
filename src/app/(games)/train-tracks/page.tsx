import type { Metadata } from "next";
import Link from "next/link";
import { FeatureShowcase } from "@/components/games/FeatureShowcase";
import { RegionBreak } from "@/components/games/SiteChrome";
import { TRACKS_FEATURES, TRAIN_TRACKS_STORES } from "@/data/games";

const TITLE = "Train Tracks Puzzle Game: Coming Soon";
const DESCRIPTION =
  "Train Tracks is an offline logic puzzle where you lay one continuous railway from entry to exit using row and column counts. 1,000 levels, Pieces mode, Endless mode and 12 trains.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/train-tracks" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/train-tracks" },
};

const faq: { q: string; a: string }[] = [
  {
    q: "What is Train Tracks?",
    a: "A logic puzzle where you lay one continuous railway line across a grid from the marked entry to the marked exit. Each row and column has a number showing how many of its cells hold track. The line never branches, never crosses itself and never closes into a loop.",
  },
  {
    q: "What is Pieces mode?",
    a: "Instead of dragging rails directly across the grid, Pieces mode gives you the exact stock of straight and curved track tiles for that level. Tap a cell to place a piece and tap again to turn it.",
  },
  {
    q: "How does Endless mode work?",
    a: "You have one minute to complete each connected zone. As soon as the line is done, your train rides through the tunnel into the next lined-up zone and the clock resets to a minute. Each zone cleared in time earns a point to collect new trains.",
  },
  {
    q: "Does it work offline?",
    a: "Yes. Every level, Endless mode, the daily puzzle and the hints work without a connection, and you don't need an account.",
  },
  { q: "Where can I get it?", a: TRAIN_TRACKS_STORES },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": ["VideoGame", "MobileApplication"],
    name: "Train Tracks",
    description:
      "A railway logic puzzle. Lay one continuous line from entry to exit matching every row and column count. 1,000 levels across five difficulties, Pieces mode, Endless mode with 12 trains and hints that teach. Plays offline.",
    url: "https://jessebeuman.com/train-tracks",
    image: "https://jessebeuman.com/images/train-tracks-icon.png",
    applicationCategory: "GameApplication",
    genre: "Puzzle",
    gamePlatform: ["Android"],
    operatingSystem: "Android",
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

export default function TrainTracksPage() {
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
            <img
              className="hero-icon"
              src="/images/train-tracks-icon.png"
              alt="Train Tracks app icon"
              width={88}
              height={88}
            />
            <span className="pill-soon">Coming soon</span>
            <h1>Train Tracks: lay one line from entry to exit.</h1>
            <p className="lead">
              1,000 logic puzzles across five difficulties, a Pieces mode, a timed Endless run with 12 trains to
              collect, and hints that teach. Plays offline, with no account.
            </p>
            <div className="btns">
              <a className="btn btn-main" href="#features">
                Watch it in action
              </a>
              <Link className="btn btn-plain" href="/#games">
                See all games
              </Link>
            </div>
            <p className="soon">{TRAIN_TRACKS_STORES}</p>
          </div>

          <div className="tracks-hero-card">
            <div className="demo-head">
              <strong>Coming soon</strong>
              <span>Real footage from the app</span>
            </div>
            <div className="tracks-hero-shot">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/games/train-tracks-ride.png"
                alt="Train Tracks puzzle solved with a steam locomotive and carriages riding the curved rails"
              />
            </div>
          </div>
        </div>
      </section>

      <RegionBreak />

      <section>
        <div className="wrap">
          <h2 style={{ marginBottom: 20 }}>Three rules. One continuous railway.</h2>
          <div className="rules">
            <div className="rule">
              <div className="mini">
                <span className="ok">3</span>
                <span>2</span>
                <span>1</span>
              </div>
              <p>
                <strong>Follow the counts</strong>The number beside each row and above each column tells you how many of
                its cells hold track.
              </p>
            </div>
            <div className="rule">
              <div className="mini">
                <span>─</span>
                <span>┐</span>
                <span></span>
                <span></span>
                <span>└</span>
                <span>─</span>
              </div>
              <p>
                <strong>One single line</strong>Connect the marked entry to the exit. The track never branches, crosses
                itself or loops back.
              </p>
            </div>
            <div className="rule">
              <div className="mini">
                <span>✕</span>
                <span>?</span>
                <span>✕</span>
              </div>
              <p>
                <strong>Never guess</strong>Mark empty cells with ✕ and work out every move by logic. Every puzzle has
                one answer.
              </p>
            </div>
          </div>
        </div>
      </section>

      <FeatureShowcase
        id="features"
        heading="A first look"
        intro="Click a feature to see a short clip from the work-in-progress app."
        features={TRACKS_FEATURES}
      />

      <section>
        <div className="wrap inside">
          <h2>What&apos;s coming</h2>
          <ul>
            <li>
              <b>1,000 levels</b>
              <span>Five difficulties from Easy to Master, 200 levels each, ordered gentle first.</span>
            </li>
            <li>
              <b>Draw or place</b>
              <span>
                Drag rails smoothly across the board in Levels, or switch to Pieces mode to place straights and curves
                from a tray.
              </span>
            </li>
            <li>
              <b>Endless mode</b>
              <span>
                Clear random 6×6, 7×7 or 8×8 zones within a minute each as the train rolls through flush tunnels into
                the next connected zone.
              </span>
            </li>
            <li>
              <b>12 trains</b>
              <span>
                Earn points in Endless mode to collect steam, diesel and electric trains that ride every board you solve.
              </span>
            </li>
            <li>
              <b>Daily puzzle</b>
              <span>A fresh puzzle every day with a forgiving streak that survives a missed day.</span>
            </li>
            <li>
              <b>Hints that teach</b>
              <span>Highlights the cells that matter and names the logical step before showing the move.</span>
            </li>
            <li>
              <b>Play your way</b>
              <span>
                12 calm themes, three text sizes, choice of total or remaining counts, sideways play and offline support
                with no account.
              </span>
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
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
