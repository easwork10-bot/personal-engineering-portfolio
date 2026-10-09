<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

<!-- LOVABLE:END -->

## Portfolio architecture

- Preserve the TanStack Start runtime and configuration when importing a portfolio; transplant frontend source only to avoid a framework migration.
- Keep verified facts in a single typed content module and use separate Work, Academic, Lab, Experience and About routes for consistent facts and shareable sections.
- Use clearly identified concept previews instead of invented screenshots or live product data to preserve visual richness without false claims.
- Compose all Work project chapters on the single Work leaf route; keep project facts centralized and scope compact exhibit styles to that page to avoid changing shared homepage previews.
