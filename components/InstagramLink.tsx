import { Instagram } from "lucide-react";

export default function InstagramLink({ className = "" }: { className?: string }) {
  return (
    <a
      href="https://instagram.com/sexkul.mr"
      target="_blank"
      rel="noopener noreferrer"
      className={`!inline-flex !items-center !gap-2 !font-readable ${className}`}
    >
      <Instagram aria-hidden="true" className="!h-5 !w-5 !shrink-0" />
      <span>@sexkul.mr</span>
    </a>
  );
}
