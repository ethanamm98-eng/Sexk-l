# Editing the design

The website uses Tailwind CSS v3. Styling is next to the JSX that it affects.

- `components/HomeHero.tsx`: home headline, outline text, stacked buttons and portrait.
- `app/page.tsx`: home sections, outlined quote and responsive product preview.
- `components/AuthForm.tsx`: inputs (`fieldStyle`) and password visibility controls.
- `components/AdminDashboard.tsx`: full-width Products / Blog tabs.
- `components/BlogAdmin.tsx`: editor, previews and saved articles.
- `lib/styles/controls.ts`: shared navigation and blog action button utilities.
- `lib/styles/base.ts`: document defaults and brand color variables.
- `tailwind.config.cjs`: fonts and animation keyframes.

`app/globals.css` contains only Tailwind's three entry directives. The previous
numbered `ui-####` rules, selector registry and migration script were removed.

For example, `text-xl`, `gap-4` and `max-[650px]:p-4` set size, spacing and
responsive padding. Variants such as `[&_.post-meta]:text-sm` style generated or
nested content. Complex gradients, transforms and exact values use Tailwind's
arbitrary utilities. Semantic names such as `post-card` remain as markers for
these variants and existing animation/query selectors; there is no separate CSS
stylesheet for them.

Shared utilities are kept as complete class strings so Tailwind can discover
them. Do not construct utility names from fragments at runtime.

The email templates retain their email-compatible markup and inline styling;
they are delivered outside the website and cannot depend on its Tailwind bundle.
SVG artwork retains its internal drawing attributes.
