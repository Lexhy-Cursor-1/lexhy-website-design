<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project architecture
- Geographic tax comparisons use the Lovable-managed Google Maps JavaScript loader with explicit user activation; this preserves attribution and avoids loading maps for every journey visit.
- Use TanStack Start file routes and the shared root layout for the marketing site; this keeps navigation and page metadata consistent.
- Keep original public Lexhy copy in `src/components/lexhy/original-content.ts` and its sample-data demo isolated in `public/client-demo.html`; preserve the existing experience without connecting demo data to production services.
- Store walkthrough audience in URL search state and keep transient playback locally; links must open the intended audience directly.
- Pages are scroll journeys: each declares its scenes and renders them through the shared `Journey` in `src/components/lexhy/voyage` (plain three.js, browser-only, text kept in the page itself), so every page moves alike; before changing its rendering or performance read the `3d-game` skill, because freezes and flicker in 3D scenes have non-obvious causes.
