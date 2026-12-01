import { useId } from "react";

export default function PhoneProductImage({ src, alt }: { src: string; alt: string }) {
  const clipId = `phone-${useId().replace(/:/g, "")}`;

  return (
    <svg viewBox="0 0 260 360" role="img" aria-label={alt} className="!h-full !w-full p-4 drop-shadow-xl">
      <defs>
        <clipPath id={clipId}>
          <rect x="56" y="26" width="148" height="304" rx="22" />
        </clipPath>
      </defs>
      <rect x="47" y="15" width="166" height="329" rx="32" fill="#ead5fc" stroke="#8b1ac8" strokeWidth="3" />
      <rect x="53" y="22" width="154" height="311" rx="25" fill="#fff8fd" />
      <image href={src} x="56" y="26" width="148" height="304" preserveAspectRatio="xMidYMid meet" clipPath={`url(#${clipId})`} />
      <rect x="103" y="31" width="54" height="12" rx="6" fill="#8b1ac8" />
      <rect x="104" y="319" width="52" height="3" rx="2" fill="#8b1ac8" opacity=".4" />
      <path d="M213 95v35M47 83v20M47 112v20" stroke="#8b1ac8" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
