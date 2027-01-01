import {
  Bangers,
  Cinzel,
  JetBrains_Mono,
  Oswald,
  Playfair_Display,
  Scheherazade_New,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["700", "900"],
});

const playfair = Playfair_Display({
  variable: "--font-poster-serif",
  subsets: ["latin"],
  weight: ["700", "900"],
});

const scheherazade = Scheherazade_New({
  variable: "--font-poster-bounty",
  subsets: ["latin"],
  weight: ["700"],
});

const oswald = Oswald({
  variable: "--font-poster-disclaimer",
  subsets: ["latin"],
  weight: ["700"],
});

const bangers = Bangers({
  variable: "--font-bangers",
  subsets: ["latin"],
  weight: ["400"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["500", "700"],
});

export const metadata = {
  title: "BeWanted — Interactive Pirate Story & Wanted Poster",
  description:
    "Live your own manga-style Grand Line adventure, earn your Marine bounty, and generate a custom Wanted Poster. 100% client-side — nothing is saved.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${playfair.variable} ${scheherazade.variable} ${oswald.variable} ${bangers.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
