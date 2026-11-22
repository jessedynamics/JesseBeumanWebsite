// Games shown on the site. Content rules: AGENTS.md "Content rules" (no ads, no tech details).

export type GameStatus = "coming-soon" | "workbench" | "live";

export interface Game {
  slug: string;
  name: string;
  status: GameStatus;
  /** One line used on cards and in metadata. */
  tagline: string;
  /** Page path, only for games that have a page. */
  href?: string;
  /** Real gameplay screenshot for active/upcoming games. */
  screenshot?: string;
  screenshotAlt?: string;
  /** App icon path, when available. */
  icon?: string;
  /** Small glyph art for early workbench games without an app yet. */
  art?: string[];
}

export interface FeatureClip {
  id: string;
  title: string;
  summary: string;
  video: string;
  poster: string;
  alt: string;
}

export const games: Game[] = [
  {
    slug: "suguru",
    name: "Suguru",
    status: "coming-soon",
    href: "/suguru",
    icon: "/images/suguru-icon.png",
    screenshot: "/images/games/suguru-card.png",
    screenshotAlt: "Real Suguru puzzle board with thick shape borders, given digits, player entries and pencil marks",
    tagline:
      "Fill each shape with the numbers 1 up to its size. Two matching numbers may never touch. 1,200 levels, 40 chapters and a daily puzzle.",
  },
  {
    slug: "train-tracks",
    name: "Train Tracks",
    status: "coming-soon",
    href: "/train-tracks",
    icon: "/images/train-tracks-icon.png",
    screenshot: "/images/games/train-tracks-card.png",
    screenshotAlt: "Real Train Tracks puzzle board with rails on sleepers, entry and exit arrows, and row and column counts",
    tagline:
      "Lay one continuous railway from entry to exit using only the row and column counts. Draw freely, place pieces, or race the clock in Endless mode.",
  },
  {
    slug: "calcudoku",
    name: "Calcudoku",
    status: "workbench",
    tagline: "Fill the grid so each cage adds, subtracts or multiplies to its target.",
    art: ["6", "", "+", "", "3", "", "×", "", "2"],
  },
  {
    slug: "killer-sudoku",
    name: "Killer Sudoku",
    status: "workbench",
    tagline: "Sudoku with dotted cages that tell you their sum, and almost no given digits.",
    art: ["15", "", "", "", "9", "", "", "", "7"],
  },
  {
    slug: "jigsaw-sudoku",
    name: "Jigsaw Sudoku",
    status: "workbench",
    tagline: "The classic rules, but the boxes are bent into odd shapes, so the usual shortcuts stop working.",
    art: ["4", "", "1", "", "2", "", "3", "", "5"],
  },
];

export const statusLabel: Record<GameStatus, string> = {
  "coming-soon": "Coming soon",
  workbench: "On the workbench",
  live: "Out now",
};

/** Store availability lines. Change when each game is live (then use the official badges). */
export const SUGURU_STORES = "Coming soon to Google Play and the Microsoft Store.";
export const TRAIN_TRACKS_STORES = "Coming soon to Google Play.";

export const SUGURU_FEATURES: FeatureClip[] = [
  {
    id: "solve",
    title: "Calm solving & auto-notes",
    summary:
      "Pencil marks clear themselves as you place numbers. Finished shapes give a soft pulse, and the last digit sends a calm ripple across the board.",
    video: "/videos/suguru-solve.mp4",
    poster: "/images/games/suguru-solve.png",
    alt: "Solving a Suguru puzzle with auto-clearing pencil marks and the solved ripple",
  },
  {
    id: "hints",
    title: "Hints that teach",
    summary:
      "A hint never just drops a number in. It highlights the cells that matter, names the technique and walks you step by step to the next move.",
    video: "/videos/suguru-hints.mp4",
    poster: "/images/games/suguru-hints.png",
    alt: "Step-by-step Suguru teaching hint highlighting cells and naming the Pointing technique",
  },
  {
    id: "chapters",
    title: "40 chapters & a grand final",
    summary:
      "Ten chapters per difficulty. Every level you finish reveals one hidden digit in that chapter's bigger final puzzle—and clearing a difficulty opens a lock in the grand final.",
    video: "/videos/suguru-chapters.mp4",
    poster: "/images/games/suguru-chapters.png",
    alt: "Completing a Suguru chapter level and revealing a hidden digit in the chapter final",
  },
  {
    id: "themes",
    title: "12 calm themes",
    summary:
      "Warm paper, seven soft pastels and four gentle dark themes. Every board keeps clear contrast, and highlights use shape as well as colour.",
    video: "/videos/suguru-themes.mp4",
    poster: "/images/games/suguru-themes.png",
    alt: "Suguru board switching cleanly across light, pastel and dark themes",
  },
  {
    id: "modes",
    title: "1,200 levels & daily puzzle",
    summary:
      "300 levels each in Easy, Medium, Hard and Expert, ordered gentle first, with one-tap Continue—plus a fresh daily puzzle with a forgiving streak.",
    video: "/videos/suguru-modes.mp4",
    poster: "/images/games/suguru-modes.png",
    alt: "Suguru Levels screen across four difficulties and the Daily puzzle streak screen",
  },
];

export const TRACKS_FEATURES: FeatureClip[] = [
  {
    id: "ride",
    title: "Draw the line & watch it ride",
    summary:
      "Drag smoothly across the grid to lay rails—or drag back along track to erase. As soon as entry meets exit, your train rides the route into the tunnel.",
    video: "/videos/tracks-ride.mp4",
    poster: "/images/games/train-tracks-ride.png",
    alt: "Drawing the final rails on a Train Tracks board and watching the steam train ride the route",
  },
  {
    id: "pieces",
    title: "Pieces mode",
    summary:
      "Prefer placing tiles? Switch to Pieces mode to lay straights and curves from an exact stock, tapping a tile to turn it into place.",
    video: "/videos/tracks-pieces.mp4",
    poster: "/images/games/train-tracks-pieces.png",
    alt: "Placing straight and curved rail pieces from the tray in Train Tracks Pieces mode",
  },
  {
    id: "endless",
    title: "Endless run & 12 trains",
    summary:
      "Clear connected zones within a minute each, earn points for every zone you finish in time, and collect 12 steam, diesel and electric trains.",
    video: "/videos/tracks-endless.mp4",
    poster: "/images/games/train-tracks-endless.png",
    alt: "Train Tracks Endless mode with tunnels and the collectible Trains screen",
  },
];

/**
 * 5x5 demo puzzle for the playable board. Unique solution, checked with a solver.
 * REGIONS[r][c] = region id, SOLUTION = the answer, GIVENS = shown at start (0 = empty).
 */
export const DEMO_PUZZLE = {
  regions: [
    [3, 3, 2, 2, 2],
    [3, 3, 2, 2, 5],
    [4, 3, 5, 5, 5],
    [4, 4, 4, 0, 0],
    [1, 1, 1, 1, 0],
  ],
  solution: [
    [1, 2, 1, 2, 4],
    [3, 4, 3, 5, 1],
    [1, 5, 2, 4, 3],
    [2, 4, 3, 1, 2],
    [3, 1, 2, 4, 3],
  ],
  givens: [
    [0, 0, 1, 0, 4],
    [3, 4, 3, 0, 1],
    [1, 5, 2, 4, 3],
    [0, 4, 0, 1, 0],
    [0, 0, 0, 0, 3],
  ],
};
