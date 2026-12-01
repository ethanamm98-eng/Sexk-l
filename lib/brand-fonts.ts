import localFont from "next/font/local";

export const dmSerifDisplay = localFont({
  src: [
    { path: "../public/fonts/DMSerifDisplay-Regular.ttf", weight: "400", style: "normal" },
    { path: "../public/fonts/DMSerifDisplay-Italic.ttf", weight: "400", style: "italic" },
  ],
  variable: "--font-dm-serif-display",
  display: "swap",
});

export const seasons = localFont({
  src: [
    { path: "../public/fonts/the-seasons-regular.otf", weight: "400" },
    { path: "../public/fonts/the-seasons-bold.otf", weight: "700" },
  ],
  variable: "--font-seasons",
  display: "swap",
});

export const caprasimo = localFont({
  src: "../public/fonts/caprasimo-regular.ttf",
  variable: "--font-caprasimo",
  weight: "400",
  display: "swap",
});
