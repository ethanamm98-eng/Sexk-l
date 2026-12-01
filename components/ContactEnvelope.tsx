export default function ContactEnvelope() {
  return (
    <div className="relative mx-auto w-full max-w-[400px] -rotate-3">
      <svg viewBox="0 0 400 290" className="w-full drop-shadow-xl" aria-hidden="true">
        <rect x="22" y="48" width="356" height="220" rx="22" fill="#fffaf6" stroke="#d8b6e9" strokeWidth="2" />
        <path d="M28 62 180 173q20 16 40 0L372 62" fill="#f7eafb" stroke="#d8b6e9" strokeWidth="2" strokeLinejoin="round" />
        <path d="m29 256 116-101m226 101L254 155" fill="none" stroke="#e9d5ef" strokeWidth="2" />
        <path d="M53 226h62m-62 10h39" stroke="#d8b6e9" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <div className="absolute right-[10%] top-[10%] flex h-28 w-20 rotate-6 items-center justify-center rounded-sm border-4 border-dotted border-[#fffaf6] bg-[#ffcae6] p-2 shadow-sm">
        <img src="/images/contact-stamp.svg" alt="" className="h-full w-full object-contain" />
      </div>
      <p className="mt-4 text-center font-serif text-2xl text-[#70417f]">Todo empieza con un mensaje.</p>
    </div>
  );
}
