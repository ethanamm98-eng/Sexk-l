// Matching, border-free navigation controls for the account and basket.
export const navIconButton = `
  !inline-flex !h-12 !w-12 !min-w-12 !items-center !justify-center !rounded-full !border-0 !bg-none
  !bg-[#f9c0f9] !p-0 !text-[#8b1ac8] !shadow-none !ring-0 transition-transform duration-200
  hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2
  focus-visible:outline-[#ff55b6] motion-reduce:transform-none
`;

export const elegantLinkHover = `
  motion-safe:transition-all motion-safe:duration-300 hover:!-translate-y-1
  hover:!shadow-[0_10px_24px_#8b1ac81f] hover:!text-[#8b1ac8] focus-visible:!outline
  focus-visible:!outline-2 focus-visible:!outline-offset-4 focus-visible:!outline-[#ff55b6]
  motion-reduce:!transform-none
`;

// Shared editorial actions: use the same treatment in the editor, list and preview.
export const blogActionButton =
  `
  !inline-flex !min-h-12 !w-auto !max-w-full !items-center !justify-center !gap-2 !rounded-full
  !border !border-solid !border-[#8b1ac8]/15 !bg-[#faf4ff] !px-5 !py-3 !font-sans !text-base
  !font-normal !leading-snug !text-[#8b1ac8] !shadow-sm transition duration-200 hover:!bg-[#f3e4ff]
  hover:!shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2
  focus-visible:outline-[#ff55b6] aria-pressed:!ring-2 aria-pressed:!ring-[#ff55b6]/50
  disabled:!cursor-not-allowed disabled:!opacity-50 [&_svg]:!h-5 [&_svg]:!w-5 [&_svg]:!shrink-0
  motion-reduce:transition-none
`;
