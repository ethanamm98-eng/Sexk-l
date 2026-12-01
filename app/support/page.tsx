import InfoPage from "@/components/InfoPage";
import SupportForm from "@/components/SupportForm";
export const metadata = { title: "Soporte técnico | Sexkúl MR" };
export default function SupportPage() {
  return <InfoPage eyebrow="Estamos para ayudarte" title="Soporte técnico"><SupportForm /></InfoPage>;
}
