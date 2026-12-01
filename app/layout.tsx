import { dmSerifDisplay, seasons, caprasimo } from "@/lib/brand-fonts";
import type { Metadata } from "next";
import Header from "@/components/Header";
import SectionTransitions from "@/components/SectionTransitions";
import Footer from "@/components/Footer";
import { CartProvider } from "@/components/CartProvider";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { documentStyles } from "@/lib/styles/base";

export const metadata: Metadata = { icons: { icon: "/images/pen-icon-pink.svg" }, title: { default: "Sexkúl MR", template: "%s · Sexkúl MR" }, description: "Herramientas educativas de sexualidad humana creadas en Puerto Rico." };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es" className={`${dmSerifDisplay.variable} ${seasons.variable} ${caprasimo.variable} ${documentStyles}`}><body className="!font-bold [font-synthesis:none] [&_input[name=password]]:!font-readable [&_input[name=confirmation]]:!font-readable [&_input[type=email]]:!font-readable [&_input[type=number]]:!font-readable [&_.quantity_b]:!font-readable [&_.quantity_b]:!font-semibold [&_.quantity-control_input]:!font-readable [&_.quantity-control_input]:!font-semibold [&_.product-quantity]:!font-readable [&_input[name=email]]:!font-readable [&_.admin-list_article_span]:!font-readable [&_.account-link]:!font-readable"><CartProvider><SectionTransitions /><Header />{children}<Footer /></CartProvider><SpeedInsights /></body></html>;
}
