const decorationVariants = {
  hero: "brand-decoration-hero\n[&.brand-decoration-hero_.decoration-pen]:right-[4%] [&.brand-decoration-hero_.decoration-pen]:bottom-[6%] [&.brand-decoration-hero_.decoration-pen]:z-[3] max-[650px]:[&.brand-decoration-hero_.decoration-pen]:w-[75px] max-[650px]:[&.brand-decoration-hero_.decoration-pen]:h-[75px] max-[650px]:[&.brand-decoration-hero_.decoration-pen]:right-[2%] max-[650px]:[&.brand-decoration-hero_.decoration-pen]:bottom-[3%]",
  about: "brand-decoration-about",
  founder: "brand-decoration-founder",
  banner: "brand-decoration-banner",
};

export default function BrandDecoration({ variant }: { variant: "hero" | "about" | "founder" | "banner" }) {
  return (
    <div className={`brand-decoration
[&.brand-decoration]:absolute [&.brand-decoration]:[inset:0] [&.brand-decoration]:overflow-hidden [&.brand-decoration]:pointer-events-none [&.brand-decoration]:z-0 ${decorationVariants[variant]}`} aria-hidden="true">
      {Array.from({ length: 12 }, (_, index) => (
        <span key={index} className={`brand-square
[&.brand-square]:absolute [&.brand-square]:w-[66px] [&.brand-square]:h-[66px] [&.brand-square]:rounded-[10px] [&.brand-square]:[transform:rotate(14deg)] max-[650px]:[&.brand-square]:w-[40px] max-[650px]:[&.brand-square]:h-[40px] motion-safe:animate-square-enter square-extra-${index + 1} ${["square-yellow\n[&.square-yellow]:top-[12%] [&.square-yellow]:right-[10%] [&.square-yellow]:[background:rgba(246,218,75,.52)]", "square-pink\n[&.square-pink]:bottom-[13%] [&.square-pink]:right-[42%] [&.square-pink]:[background:rgba(255,85,182,.18)] [&.square-pink]:[transform:rotate(-13deg)]", "square-purple\n[&.square-purple]:top-[7%] [&.square-purple]:left-[3%] [&.square-purple]:w-[32px] [&.square-purple]:h-[32px] [&.square-purple]:[background:rgba(139,26,200,.17)]", "square-outline\n[&.square-outline]:bottom-[8%] [&.square-outline]:left-[42%] [&.square-outline]:[border:1px_solid_rgba(139,26,200,.3)] [&.square-outline]:[background:transparent]"][index % 4]}`} />
      ))}
      <img className={`
        decoration-pen [&.decoration-pen]:absolute [&.decoration-pen]:w-[105px] [&.decoration-pen]:h-[105px]
        [&.decoration-pen]:object-contain [&.decoration-pen]:right-[3%] [&.decoration-pen]:bottom-[3%]
        [&.decoration-pen]:[transform:rotate(-12deg)] [&.decoration-pen]:opacity-[.9]
      `} src={`/images/pen-icon-${variant === "about" ? "pink" : variant === "founder" ? "white" : "yellow"}.svg`} alt="" />
    </div>
  );
}
