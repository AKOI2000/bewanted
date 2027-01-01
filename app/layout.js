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

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://bewanted-phi.vercel.app";

const creatorSameAs = [
  "https://github.com/AKOI2000",
  "https://x.com/codeAlausa",
  "https://www.linkedin.com/in/codeAlausa",
  "https://www.instagram.com/olayinkaalausa",
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#creator`,
      name: "Olayinka Ismail Alausa",
      alternateName: ["codeAlausa", "AKOI2000"],
      jobTitle: "Full-Stack Developer",
      description:
        "Full-stack software developer based in Lagos, Nigeria, specializing in Next.js, TypeScript, Node.js, and PostgreSQL. Creator of BeWanted and Make-A-Site.",
      url: "https://github.com/AKOI2000",
      homeLocation: {
        "@type": "Place",
        name: "Lagos, Nigeria",
      },
      knowsAbout: [
        "Next.js",
        "TypeScript",
        "Node.js",
        "PostgreSQL",
        "React",
        "Full-Stack Web Development",
      ],
      sameAs: creatorSameAs,
    },
    {
      "@type": "WebApplication",
      "@id": `${siteUrl}/#app`,
      name: "BeWanted",
      url: siteUrl,
      applicationCategory: "EntertainmentApplication",
      operatingSystem: "Any",
      browserRequirements: "Requires JavaScript and HTML5 Canvas",
      isAccessibleForFree: true,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      description:
        "BeWanted is a 100% client-side One Piece inspired interactive manga story and custom Marine Wanted Poster maker created by Olayinka Ismail Alausa. No user names or photos are ever stored.",
      creator: {
        "@id": `${siteUrl}/#creator`,
      },
      author: {
        "@id": `${siteUrl}/#creator`,
      },
      featureList: [
        "4 interactive One Piece inspired Shonen manga stories",
        "Choice-driven Marine bounty calculation",
        "Client-side voice narration via Web Speech API",
        "High-resolution HTML5 Canvas Wanted Poster PNG download",
        "iPhone HEIC and HEIF photo support in browser",
        "Zero server storage and full privacy",
      ],
    },
    {
      "@type": "WebApplication",
      name: "Make-A-Site",
      url: "https://make-a-site.alausayinka.workers.dev",
      applicationCategory: "DeveloperApplication",
      creator: {
        "@id": `${siteUrl}/#creator`,
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Does BeWanted save my name or photo?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. BeWanted runs 100% client-side in your browser. Your name and photo are never uploaded to a server or database and disappear as soon as you refresh or close the tab.",
          },
        },
        {
          "@type": "Question",
          name: "Does BeWanted support iPhone HEIC photos?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. BeWanted converts iPhone HEIC and HEIF images directly in your browser so you can frame your portrait and download your Wanted Poster seamlessly.",
          },
        },
        {
          "@type": "Question",
          name: "Who built BeWanted?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "BeWanted was built as a non-commercial One Piece fan project by Olayinka Ismail Alausa (codeAlausa), a full-stack developer based in Lagos, Nigeria working with Next.js, TypeScript, Node.js, and PostgreSQL.",
          },
        },
      ],
    },
  ],
};

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "BeWanted || One Piece Inspired Manga Story & Wanted Poster Maker",
    template: "%s || BeWanted",
  },
  description:
    "Enter your pirate name and photo, live a 4-chapter black-and-white One Piece inspired manga adventure with voice narration, and generate your own custom Marine Wanted Poster. 100% client-side. Nothing is saved.",
  keywords: [
    "One Piece wanted poster maker",
    "custom wanted poster generator",
    "anime wanted poster",
    "interactive manga story",
    "One Piece bounty generator",
    "pirate bounty poster",
    "BeWanted",
    "Olayinka Ismail Alausa",
    "codeAlausa",
  ],
  authors: [
    {
      name: "Olayinka Ismail Alausa",
      url: "https://github.com/AKOI2000",
    },
  ],
  creator: "Olayinka Ismail Alausa",
  publisher: "Olayinka Ismail Alausa",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "BeWanted",
    title: "BeWanted || Live the Manga & Claim Your Marine Bounty",
    description:
      "Play through an interactive One Piece inspired manga adventure, earn your Marine bounty through your choices, and download your custom Wanted Poster. Zero data saved.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "BeWanted || Interactive One Piece Inspired Manga & Wanted Poster Maker",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@codeAlausa",
    title: "BeWanted || Live the Manga & Claim Your Marine Bounty",
    description:
      "Enter your name and photo, play a 4-chapter Shonen manga adventure, and download your custom One Piece inspired Wanted Poster. 100% client-side.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${playfair.variable} ${scheherazade.variable} ${oswald.variable} ${bangers.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
