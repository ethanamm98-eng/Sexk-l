// Shared document defaults. Component styling lives in Tailwind className utilities.
export const documentStyles = `
  scroll-smooth [--wine:#301044] [--ink:#171219] [--pink:#ff55b6] [--rose:#8b1ac8] [--blush:#fbe6f4]
  [--cream:#fff] [--paper:#fff] [--violet:#8b1ac8] [--yellow:#f6da4b] [--line:rgba(48,_16,_68,_.14)]
  [&_*]:box-border [&_body]:m-0 [&_body]:text-[var(--ink)] [&_body]:[background:var(--cream)]
  [&_body]:font-sans [&_body]:leading-[1.5] [&_button]:[font:inherit] [&_button]:cursor-pointer
  [&_button]:[-webkit-tap-highlight-color:transparent] [&_input]:[font:inherit]
  [&_input]:[-webkit-tap-highlight-color:transparent] [&_textarea]:[font:inherit]
  [&_textarea]:[-webkit-tap-highlight-color:transparent] [&_a]:text-[inherit] [&_a]:no-underline
  [&_a]:[-webkit-tap-highlight-color:transparent] [&_img]:max-w-[100%] [&_h1]:mt-0 [&_h1]:font-serif
  [&_h1]:[text-wrap:balance] [&_h2]:mt-0 [&_h2]:font-serif [&_h2]:[text-wrap:balance] [&_h3]:mt-0
  [&_h3]:font-serif [&_h3]:[text-wrap:balance] [&_p]:mt-0 motion-reduce:[&_*]:!scroll-auto
  motion-reduce:[&_*]:![animation:none] motion-reduce:[&_*]:![transition:none]
  [&_:focus-visible]:[outline:3px_solid_var(--violet)] [&_:focus-visible]:[outline-offset:4px]
  [&_#contacto]:[scroll-margin-top:100px]
`;
