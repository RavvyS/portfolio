# Portfolio code quality review

Reviewed 2026-11-02. This is the review snapshot from before the admin-panel implementation.

Follow-up: the admin implementation added active content schemas and Redis storage, enabled build type checking, corrected the two files causing the original TypeScript errors, corrected contact feedback, and replaced static Pages deployment with server-app checks. Dependency and deployment findings below describe the earlier snapshot and should be rechecked before cleanup.

## Scope and evidence

Inspected application entry points, local import relationships, all source-file inventory, UI scaffolding, styles, configuration, package manifests, and GitHub Pages workflow. A recursive static import trace from `app/page.tsx` and `app/layout.tsx` reaches 15 local files including CSS. It reaches only 3 of the 50 files in `components/ui`: `toast.tsx`, `toaster.tsx`, and `use-toast.ts`. Framework entry points and build configuration were inspected separately; lack of a runtime import does not prove a build dependency is unused. No database code or live API requests exist in the active page path. No authenticated mail-provider or browser verification was performed.

`npx tsc --noEmit` currently fails with four errors: the unused email action uses `ZodError.errors` and has two inferred-any errors; unused StarField calls `useRef<number>()` without an initial value. The previous Webpack production build passed, but configuration skips type checking. That build does not establish type safety.

## Findings and cleanup decisions

| Priority | Finding and evidence | Why unnecessary or problematic | Expected impact | Risk and recommended action |
| --- | --- | --- | --- | --- |
| High | `next.config.mjs:20` sets `typescript.ignoreBuildErrors: true` | Successful deploys can conceal broken source. Current type errors demonstrate this. | Reliable build gate; no visual change. | Resolve or remove confirmed dead files first, then enable checking and build. Do not simply enable the gate before resolving errors. |
| High | `components/contact-form.tsx:48-78` navigates to `mailto:` but claims “Sent!” and resets entered data | Navigation cannot confirm mail app availability or delivery. Users may lose their text without sending it. | More honest feedback and preserved input. | Keep mailto behavior, change copy to ask the user to finish sending in their mail app, and retain input. Actual server email is a separate feature, not cleanup. |
| Medium | `app/actions/send-email.ts` has no callers; `resend` is used only there | Active form uses mailto. Dormant server implementation duplicates validation and causes three TS errors. | Remove a broken, unused integration and its dependency after full reference check. No current browser-bundle saving claimed. | Remove only if keeping static/mailto contact. Reintroducing real email would require server hosting, validation and provider configuration. Do not log secrets or carry provider error details into the UI. |
| Medium | `components/star-field.tsx`, `typing-effect.tsx`, `chatbot-modal.tsx` have no reachable imports | Old presentation features are disconnected. StarField creates a TS error; chatbot embeds an unrelated external site. | Less source and maintenance; remove one TS error. Since disconnected, bundle savings may be negligible. | Low risk for current page. Check all references before removing; preserve in Git history if desired. |
| Medium | 47/50 `components/ui` files are disconnected from current entry points | Broad starter component catalog is retained despite a small portfolio UI. | Substantial source/dependency reduction and smaller install surface; runtime bundle savings are not measured. | Remove unused component files before packages. Preserve the 3 reachable toast files initially. Tools that generate new components may expect this catalog; regeneration is possible. |
| Medium | `app/layout.tsx` mounts Toaster, but no active consumer calls `toast()` | Even the reachable toast infrastructure currently provides no visible behavior. | Can remove remaining toast files and Radix toast package after removing layout integration. | Search application consumers again before removal; do not remove the theme provider, which is active. |
| Low | `hooks/use-mobile.tsx` and `components/ui/use-mobile.tsx` are byte-identical; two toast-hook implementations also exist | Duplicate stateful infrastructure encourages divergence. Neither top-level hooks file is reached by the current page. | Less duplication; avoids two independent toast stores. | Toast files differ, so do not blindly overwrite one with the other. Remove unreachable files or choose one canonical module if preserving the UI kit. |
| Medium | `app/globals.css:57,151,194-214` layers old rules and later overrides; `styles/globals.css` is not imported | Multiple sources for colors and hero dimensions make changes fragile. Some old declarations still contribute properties, so entire earlier blocks are not safe to delete blindly. | Easier theme changes and fewer accidental regressions. | Consolidate selector by selector, preserve computed styles, then visually compare both themes at desktop/mobile widths. Keep portrait-caption contrast. |
| Low | Repeated IntersectionObserver setup in page, contact, skills, timeline and writing | The same reveal-once behavior is independently maintained in five places. | A small shared `useReveal` hook can centralize cleanup and defaults. | Preserve each threshold, stagger and reduced-motion behavior. Consolidate only after higher-value removals; avoid a large animation abstraction. |
| Medium | `components.json` points to nonexistent `tailwind.config.ts`; actual config is `tailwind.config.js` | Component generator configuration is stale. | Prevents future generator misconfiguration. | Update the path if retaining the generator; otherwise remove generator metadata only after deciding to stop using it. |
| Medium | `next.config.mjs:17` contains obsolete `eslint` configuration; `package.json` has `next lint` and `jest` scripts without an installed Jest runner | Scripts/config promise checks that are not set up. Build already warns about ESLint config. | Clearer, executable developer workflow. | Remove obsolete options, then either configure real lint/test tools or remove unsupported scripts. Do not add low-value tests solely to keep the script. |
| Low | `package-lock.json` and `pnpm-lock.yaml` coexist; CI uses npm | Competing lockfiles can produce different installs or hosting detection. | Reproducible install path. | Prefer npm to match current CI, then regenerate only its lockfile after dependency pruning. Verify clean installation first. Do not manually edit lockfile dependency trees. |
| Medium | GitHub Pages basePath is conditional, while image/CV paths in `app/page.tsx` begin at `/` | Root-relative public assets may break when hosted under `/portfolio`; Vercel root deployment is unaffected. | Prevents missing portrait and CV in subpath deployment. | Keep Pages workflow until hosting choice is explicit; make asset paths basePath-aware if supporting both. Test exported output with the repository prefix. |
| Low | Five `public/placeholder*` files have no discovered source references | Starter assets are disconnected. | Small public-output reduction. | Check styles and metadata before deleting. Keep the actual portrait and CV. |

## Dependency handling

Candidate removals after UI pruning include unused Radix component packages, Recharts, react-hook-form/resolvers, cmdk, date-fns, embla-carousel-react, input-otp, react-day-picker, react-resizable-panels, sonner and vaul. Resend is tied to the dormant email action. Zod is also referenced by dormant UI/form infrastructure and the email action; remove it only after checking both.

Do not delete `react-dom`, Next.js, React, next-themes, lucide-react, clsx or tailwind-merge just because not every package has a direct application import. Keep class-variance-authority while toast/UI consumers remain. Inspect Tailwind/PostCSS configuration before removing tooling packages: `tailwindcss-animate` is a configured Tailwind plugin. Autoprefixer is not explicitly configured here, but should be evaluated with the CSS toolchain rather than classified solely by source imports. No numeric bundle or speed improvement is claimed without measurement.

## Recommended order

1. Review the existing dirty tree and preserve all current portrait, project, theme and CV work. No commit, push or deployment has been performed by this review.
2. Correct contact feedback and keep form input. Fix stale generator configuration and unsupported scripts/options.
3. Remove confirmed disconnected presentation files, dormant email code and duplicate hooks. Re-run the import trace.
4. Prune unused UI components and then their exclusive packages using npm. Review the lockfile diff; verify a clean install.
5. Enable TypeScript build validation once `npx tsc --noEmit` passes.
6. Consolidate CSS and reveal logic in separate small changes. Compare desktop/mobile views and Light/Dark/System selection, persistence, and live OS appearance changes. Check project filters, details, links and mailto content.
7. Run production build and diff checks; verify portrait/CV paths for each supported deployment target. Deploy only through an authorized working deployment path.

## Boundaries

No database query redundancy was found because the active portfolio has no database layer. No repeated live API fetching was found in active components. Analytics is intentional instrumentation, not automatically dead code. Public links are not API calls. Unused scaffolding increases maintenance/install cost but may already be tree-shaken from the runtime bundle. Static reachability findings should be confirmed again immediately before deletion.
