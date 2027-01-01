# Rebuild Lexhy in another Lovable project

Prepared from the current Lexhy source on 1 January 2027. This is source and guidance, not a guarantee that a text prompt recreates every pixel automatically.

## What to tell the destination project

Rebuild the supplied Lexhy website faithfully. Treat the attached files as the source of truth, not a brief for a redesign. Use TanStack Start with React and TypeScript. Preserve all three pages, exact copy, logo, shared cinematic scroll journey, geometric L-slice animation, responsive layout, pause/reduced-motion behaviour, member/law-firm walkthroughs, original public copy and anonymous sample-data client demo. Do not add accounts, open applications, payments, actual member data or live AI services. Follow LEXHY-REQUIREMENTS.md and preserve OPEN-ITEMS.md.

Restore each supplied source file to its labelled project-relative path. On a fresh modern Lovable project, reconcile dependencies with package.json using the package manager and retain the destination's platform-managed configuration where needed. Generate src/routeTree.gen.ts through TanStack tooling; it is intentionally omitted. Do not copy repository metadata, project IDs into platform configuration, secrets or old build output. Use the included tests and browser checks before reporting completion. The archive deliberately omits the old lockfile; install dependencies rather than manually creating one.

## Photographs: important portability check

The source uses 32 existing .asset.json media references, not embedded photograph binaries. PHOTO-SOURCES.json maps every referenced photograph to its original licensed source. Keep THIRD-PARTY-NOTICES.md and its rights caveats. Try the existing media references in the destination preview and published site; verify every image actually renders. Do not assume that a reference copied from this project proves destination access.

If a reference is unavailable, reacquire the exact photograph from its listed original source, resize/compress it to match the recorded presentation, and upload it through the destination project's lovable-assets CLI. Save the CLI's new pointer and update the matching import. Do not invent asset IDs or use this project's storage credentials. Do not substitute AI-generated imagery or different stock photography without the owner's approval. Preserve the photo order, alt text, unlabelled treatment and muted colours. The original photo sources may be necessary if the source project is later deleted.

Pexels photographs are supplied as website-use references, not a standalone stock-photo collection. The notices record prior checks of free commercial-use copyright permission and applicable restrictions; separate model, parental, artwork, trademark and property rights remain unverified. Recheck source terms when reacquiring images.

## Verify the rebuilt site

- Home starts with “Invite only.”, “A meeting of minds.” and one Explore the circle link; no oversized repeated wordmark or release badge.
- “Your network is your currency.” leads into private aviation, superyacht marina and philanthropy images.
- “Speed of judgment, your moat.” with legal/tax references leads into Himeji Castle then Singapore River; retain the remaining regional scenes.
- Curated Circles has its four-photo story. Release 1 retains all five practical capabilities.
- APAC destinations include Australia and New Zealand; extreme-sport photographs precede the Release 2 feature reveal. Group skiing is still the unresolved POV replacement.
- Clients uses linked geometric frames, never two vertical stacks; do not restore Beyond.
- Check all photos, navigation, membership copy, contact email, dialog demo, both walkthrough audiences, motion pause and reduced-motion mode on phone and desktop.
- Run the supplied tests with a maximum of two workers, inspect the destination's build check and verify the published site before switching the domain.

## Connect www.lexhygroup.com after rebuilding

These are instructions only: this file does not connect a domain. Custom domains require a paid Lovable plan and appropriate domain/DNS access.

1. Publish the destination project and check its new Lovable URL first.
2. Open Project Settings → Domains, or Publish → Add custom domain. Choose Connect Domain for an existing domain. Enter the desired hostname for lexhygroup.com / www.lexhygroup.com and choose the root/www redirect arrangement offered by the setup flow.
3. Use automatic DNS setup when available, or add only the exact website and verification records the destination setup supplies at the authoritative DNS provider. Never reuse an IP address or verification token from this source project.
4. Before changing records, save the current DNS settings. Preserve email MX, SPF, DKIM and DMARC records and unrelated subdomains. Replace only conflicting website records required by the new connection. If moving nameservers, first preserve and recreate every needed DNS record; a nameserver move is not normally necessary for an externally managed connection.
5. If Lovable reports that the domain is already attached to another project, follow the ownership/move flow. Where the workspace Domains page requires it, disconnect the old project's attachment only when the new published site is ready. Do not disconnect pre-emptively.
6. Wait for ownership verification and HTTPS setup. Check the Domains page until Active, then test both root and www. Choose the preferred connected hostname as Primary through its menu if desired.
7. Check all three pages, media and email links on the final domain. Restore the previous website DNS if cutover fails; retain the previous site until the new one is confirmed.

Do not promise an exact activation time: DNS and certificate setup vary. Use the status and setup instructions shown in the destination project.

Official references:
- https://docs.lovable.dev/features/projects/import-project
- https://docs.lovable.dev/features/projects/chat#attach-files-as-context
- https://docs.lovable.dev/features/publish
- https://docs.lovable.dev/features/custom-domain-connect

## Best ways to use these files

For the single Markdown handoff: attach Lexhy-Rebuild-and-Domain.md in the destination project and ask it to follow the opening instruction. You can paste its contents, but attaching keeps a long source file together. Markdown attachments are context, not an automatic full-project import.

For a more faithful full-source transfer: in the Lovable dashboard choose + → Import project to Lovable → Everything else → Upload code, and upload Lexhy-Source.zip. Follow the rebuild instructions after import. The archive contains source, references and notices; it does not bundle the actual stock-photo binaries.
