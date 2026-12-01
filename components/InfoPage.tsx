import type { ReactNode } from "react";
import BrandDecoration from "./BrandDecoration";

export default function InfoPage({ eyebrow, title, children }: { eyebrow: string; title: string; children: ReactNode }) {
  return (
    <main>
      <section className="branded-banner !relative !isolate !overflow-hidden !bg-gradient-to-br !from-[#fff0f8] !via-[#f9eaff] !to-[#fff8d7] !px-6 !py-20 sm:!px-12">
        <BrandDecoration variant="banner" />
        <div className="!relative !z-10 !mx-auto !max-w-5xl">
          <span className={`
            eyebrow [&.eyebrow]:block [&.eyebrow]:mb-[18px] [&.eyebrow]:text-[.64rem] [&.eyebrow]:[font-weight:900]
            [&.eyebrow]:tracking-[.16em] [&.eyebrow]:uppercase [&.eyebrow.dark]:text-[var(--rose)] dark
          `}>{eyebrow}</span>
          <h1 className="!mb-0 !max-w-4xl !text-[clamp(2.3rem,6vw,4.5rem)] !leading-tight !text-[#6f218f]">{title}</h1>
        </div>
      </section>
      <section className="!mx-auto !max-w-5xl !px-6 !py-14 sm:!py-20">
        <div className="!rounded-3xl !border !border-[#ecd9ef] !bg-white !p-6 !font-readable !font-normal !text-base !leading-[1.85] !text-[#594562] !shadow-[0_15px_50px_#8b1ac808] sm:!p-12 [&_h2]:!mb-3 [&_h2]:!mt-9 [&_h2]:!text-2xl [&_h2]:!text-[#8b1ac8] [&_a]:!text-[#8b1ac8] [&_a]:!underline [&_a]:!underline-offset-4 [&_p]:!mb-5">{children}</div>
      </section>
    </main>
  );
}
