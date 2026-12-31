AGENTS.md — Sirpakoodam

1. Project Overview
   Sirpakoodam (சிற்பக்கூடம்) is a premium Tamil temple heritage and cultural publication website.

The website covers temple history, architecture, deities, festivals, devotional songs, historical stories, temple management and visitor information.

Priorities:

- Maintainable architecture
- Premium editorial design
- Accessibility
- Responsive layouts
- SEO
- Performance
- Clean, readable code

2. Technology Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS v4
- Lucide React
- Framer Motion
- clsx
- tailwind-merge
  Do not introduce additional dependencies without a genuine requirement.

3. Architecture Rules
   Follow the existing project architecture.

- src/app/ — Next.js routes, layouts and framework-level files.
- src/content/ — Centralized editable website content and image references.
- src/modules/ — Page modules and feature-specific implementation.
- src/shared/ — Application-wide reusable components, hooks, utilities, types and configuration.
- src/styles/ — Global design tokens, fonts and style utilities.
- public/ — Static images, icons and font assets.
  Module ownership
  Each module owns its relevant components, configuration, constants, hooks, types and utilities.

Create folders and files only when necessary. Do not create empty abstractions just to maintain uniformity.
Import boundaries

- App routes should compose modules rather than contain large UI implementations.
- Modules can consume centralized content and shared utilities.
- Shared code must not depend on individual modules.
- Content files must not import React components or UI implementation.
- Avoid circular dependencies.
- Avoid unnecessary barrel files (index.ts).

4. React and TypeScript Standards

- Use functional components.
- Use TypeScript for components, props and data structures.
- Prefer meaningful type and interface names.
- Avoid any; use proper types.
- Do not use React.ReactNode.
- Import type ReactNode directly from react when a React node type is required.
- Prefer type inference when explicit annotations add no value.
- Avoid unnecessary type assertions and non-null assertions.
- Keep components focused and readable.
- Avoid deeply nested conditional rendering.
- Use early returns when appropriate.
- Use named constants instead of unexplained magic values.

5. Component Organization

- Keep page-level components inside their respective module's components/ directory.
- Extract components when they have independent responsibilities or meaningful reuse.
- Keep small, closely related UI elements together when separation adds no value.
- Do not create a component for every HTML element.
- Avoid excessively large components.
- Avoid unnecessary prop drilling.
- Use descriptive component names.
- Follow existing export conventions.

6. Code Splitting and Performance
   Use code splitting thoughtfully, not excessively.

- Prefer Next.js Server Components by default.
- Add "use client" only when browser APIs, React state, effects or event handlers are required.
- Keep client component boundaries as small as practical.
- Use dynamic imports only when they provide a meaningful performance benefit.
- Do not dynamically import every component.
- Avoid unnecessary useMemo, useCallback and memo.
- Use next/image where appropriate.
- Provide image dimensions or aspect ratios to prevent layout shifts.
- Avoid unnecessary JavaScript and duplicate dependencies.
- Prefer server-side rendering for content-driven pages.

7. Semantic HTML and Accessibility
   Use semantic HTML elements correctly.

- <header> for header content.
- <nav> for navigation.
- <main> for primary page content.
- <section> for meaningful thematic sections.
- <article> for independently meaningful content.
- <aside> for complementary content.
- <footer> for footer content.
- <figure> and <figcaption> for images with captions where appropriate.
- <button> for actions.
- <a> or Next.js Link for navigation.
- Maintain a logical heading hierarchy (h1 through h6).
- Do not use generic <div> elements when semantic elements are appropriate.
- Do not use clickable <div> or <span> elements.
- Provide meaningful image alt text.
- Ensure keyboard accessibility and visible focus states.
- Use accessible labels for form controls.
- Maintain sufficient color contrast.

8. SEO Standards
   SEO is mandatory for every public-facing page.
   Page metadata

- Define meaningful metadata for every public-facing route.
- Use the Next.js Metadata API.
- Use metadata or generateMetadata in the appropriate page.tsx or layout.tsx.
- Use unique page titles and descriptions.
- Include canonical URLs where appropriate.
- Configure Open Graph metadata.
- Configure Twitter metadata.
- Use existing centralized SEO utilities.
- Avoid duplicate metadata across pages.
- Ensure metadata accurately reflects page content.
  Content SEO
- Use one meaningful primary <h1> per page.
- Maintain logical heading hierarchy.
- Use descriptive internal links.
- Provide meaningful image alt text.
- Use descriptive URLs and slugs.
- Avoid keyword stuffing.
- Keep content readable and factually accurate.
  Technical SEO
- Maintain robots.ts and sitemap.ts.
- Use structured data only when accurate and applicable.
- Do not invent business details, addresses, ratings or organizational information.
- Ensure appropriate canonical URLs.
- Keep important content accessible to search engines.

9. Content Management
   All editable website content belongs in src/content/.

This includes:

- Temple information
- Historical stories
- Architecture descriptions
- Deity information
- Festivals and rituals
- Songs and lyrics
- Management records
- Visitor information
- Image references
  Actual image files must remain in public/images/.

Organize image references in the corresponding src/content/{category}/images.ts files.

Do not hardcode large content collections directly inside UI components.

Do not invent historical facts, dates, people, lyrics, translations, rituals or temple information. Mark unverified sample content clearly. 10. Design System
Preserve the established Sirpakoodam visual identity.
Colors
Name Color
Limestone Ivory #F4EFE4
Aged Sandstone #D6C3A5
Deep Temple Brown #2C211B
Traditional Vermilion #873D2E
Antique Bronze #987342
Inscription Grey #81776A
Ancient Stone #211B17
Warm White #FBF8F1
Typography

- Tamil display: Noto Serif Tamil
- Tamil body: Noto Sans Tamil
- English display: Cormorant Garamond
- English body: Inter
  Design principles
- Premium cultural heritage editorial aesthetic.
- Strong typography and clear visual hierarchy.
- Consistent spacing and alignment.
- Responsive layouts.
- Avoid generic dashboard-style designs.
- Avoid excessive gradients, shadows and rounded cards.
- Avoid repetitive image grids.
- Prefer CSS/SVG decorative motifs such as temple pillars, arches, lotus dividers, kolam patterns and gopuram geometry.
- Do not replace established design elements without a clear reason.

11. Tailwind CSS v4 Guidelines

- Use Tailwind CSS v4 syntax and conventions.
- Use CSS-first configuration with @import "tailwindcss";.
- Define design tokens using @theme in the global stylesheet.
- Do not create or rely on a traditional tailwind.config.js unless a specific compatibility requirement exists.
- Use CSS variables for reusable design tokens such as colors, fonts, spacing, and other theme values.
- Use modern utility classes supported by Tailwind v4.
- Avoid deprecated v3 configuration patterns and outdated utilities.
- Use arbitrary values only when design tokens or standard utilities are insufficient.
- Use cn() from @/shared/lib/utils to combine conditional classes and resolve Tailwind conflicts.
- Keep component-specific styling in Tailwind utilities; use custom CSS only for complex effects, animations, and reusable visual patterns.
- Preserve Sirpakoodam's established color palette, typography, spacing, and responsive design.
- Avoid unnecessary custom CSS and duplicated utility combinations.
- Prefer mobile-first responsive design.
- Do not introduce additional styling libraries without a clear requirement.

12. Next.js Standards

- Follow App Router conventions.
- Use Link for internal navigation.
- Use next/image for optimized images where appropriate.
- Use next/font for font optimization when applicable.
- Keep layouts focused on shared page structure.
- Use loading.tsx, error.tsx and not-found.tsx appropriately.
- Keep server-only code out of client components.
- Use route parameters and metadata generation correctly.
- Avoid unnecessary client-side fetching for static content.

13. Security and Reliability

- Never expose secrets or API keys in client-side code.
- Use environment variables for sensitive configuration.
- Validate external inputs where applicable.
- Avoid unsafe HTML rendering.
- Do not introduce unnecessary external scripts.
- Handle errors gracefully.
- Never fabricate successful API responses or real-world information.

14. Code Quality

- Write clean, readable and maintainable code.
- Follow consistent naming conventions.
- Remove unused imports and dead code.
- Avoid duplicate implementations.
- Avoid overengineering.
- Avoid premature abstractions.
- Avoid unnecessary comments that repeat the code.
- Add comments for complex logic or important architectural decisions.
- Preserve existing working functionality.

15. Development Workflow
    Before modifying code:
1. Inspect the relevant project structure.
1. Read applicable AGENTS.md instructions.
1. Understand existing implementations.
1. Identify the exact files requiring changes.
1. Avoid unrelated modifications.
   During implementation:

- Make focused changes.
- Follow existing conventions.
- Do not rewrite working code unnecessarily.
- Do not introduce additional features beyond the request.
- Do not create unnecessary files.
- Preserve the established architecture and design system.
  After implementation:
- Summarize modified and created files.
- Explain important implementation decisions.
- Report limitations or unresolved issues.
- Run focused checks appropriate to the change.
- Run full builds and comprehensive checks when requested or when the scope warrants them.

16. Golden Rules
1. Architecture before implementation.
1. Semantic HTML before generic elements.
1. Server Components by default.
1. Client Components only when necessary.
1. SEO for every public-facing page.
1. Centralized content and image references.
1. Shared code only when genuinely reusable.
1. Code splitting only when beneficial.
1. No unnecessary dependencies.
1. No overengineering.
1. No invented temple heritage information.
1. Preserve the Sirpakoodam design identity.
