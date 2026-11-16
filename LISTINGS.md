# Where Tufan Studio products are listed

Every external page that lists or links a Tufan Studio product. Each one has to be checked or updated when its product changes (version, tool count, description). Last updated 2026-11-16 (v1.2.1).

Status key: **live**, **pending** (submitted, waiting on someone), **todo** (not done yet), **skipped** (decided against, with the reason).

---

## Tufan-Blox-Bridge (Roblox Studio MCP server and plugin)

Current version: **1.2.1** on GitHub (released 2026-11-16; npm still at 1.1.0 until `npm publish` is run from `server/` after `npm login`), **87 tools** (28 in core mode, 50 in read-only mode). Site hub: https://www.tufanstudio.net/roblox-studio-mcp

### Listings

| Where | URL | Status | Notes |
|---|---|---|---|
| GitHub repo | https://github.com/drgost1/Tufan-Blox-Bridge | live | Repo homepage field points to the site hub. README links the site, the 3 guides and Tufan Studio. |
| npm | https://www.npmjs.com/package/tufan-blox-bridge | live | npm shows `server/README.md` from the **last published version**, so README edits appear on npm only after the next publish. |
| Glama | https://glama.ai/mcp/servers/drgost1/Tufan-Blox-Bridge | live | Approved 2026-11-16. Dockerfile form: build step `cd server && npm install && npm run build`, CMD `node server/dist/index.js`, Node 26, no placeholder env. Build test passed and a release was created. TDQS 3.3/5 on release 0.1.0 (Tool Count 1/5 because of 87 tools). Release 0.1.1 (2026-11-16, commit 6681d02) adds annotations and parameter descriptions; `npm run check:tools` in `server/` is the gate before any rebuild. Glama only sees new commits after **Admin > Repository > Sync Server**, then build from `/admin/dockerfile` and press Create Release on the test page. |
| mcpservers.org | https://mcpservers.org | live | Approved 2026-11-16 (free tier, contact info@tufanstudio.net). |
| awesome-mcp-servers | https://github.com/punkpeye/awesome-mcp-servers/pull/19595 | pending | Gaming section, Glama score badge added. Bot labels: `has-glama`, `valid-name`, `has-emoji`; check passes. Waiting for a maintainer to merge. PR branch `add-tufan-blox-bridge` on the fork drgost1/awesome-mcp-servers. |
| Official MCP Registry | https://registry.modelcontextprotocol.io | todo | `server.json` and npm `mcpName` (`io.github.drgost1/tufan-blox-bridge`) are ready. Needs a GitHub device login that only the account owner can approve: from the repo folder run `mcp-publisher login github`, then `mcp-publisher publish`. PulseMCP and other directories copy from this registry automatically. |
| Roblox DevForum (Community Resources) | https://devforum.roblox.com | todo | Draft post kept outside the repo. To be posted from Nafis's own account. |
| Reddit r/robloxgamedev | https://www.reddit.com/r/robloxgamedev | todo | Draft post kept outside the repo. To be posted from Nafis's own account. |
| YouTube setup video | https://youtube.com/@tufanstudio_ts | todo | 3-4 minute "Connect Claude Code to Roblox Studio" tutorial, linking the setup guide. |
| mcp.so | https://mcp.so | skipped | Listing costs $39. Not paid without approval. |
| Smithery | https://smithery.ai | skipped | Stopped taking new submissions on 2026-10-31. |

### Pages on this site

- `/roblox-studio-mcp` (hub), content in `src/lib/bloxBridge.ts`
- `/roblox-studio-mcp/setup`, `/not-working`, `/best-servers`, content in `src/lib/bloxGuides.ts`

The comparison page quotes competitor star counts and status as of 2026-11-15. Re-check them before editing.

### Release checklist (do all of these on every new version)

1. Bump the version in `server/package.json` and in both places in `server.json`, then `npm publish` from `server/`.
2. Create the GitHub release with `TufanBloxBridge.rbxm` attached.
3. If the tool count changed, update it everywhere: README (both), `server/package.json` description, GitHub repo description, `src/lib/bloxBridge.ts` and `src/lib/bloxGuides.ts` on this site, and the awesome-mcp-servers line if it mentions a number.
4. Glama: run a new build test from `/admin/dockerfile` (or turn on Auto-Release on `/admin/releases`) so its release matches.
5. Official MCP Registry: `mcp-publisher publish` again (it reads the version from `server.json`).
6. Update the version and tool count at the top of this file.
7. Deploy the site and submit the changed URLs to IndexNow.

---

## Other products and repos that link the site

| Repo or profile | Links to | Status |
|---|---|---|
| github.com/drgost1/fivem-studio | homepage field | live |
| github.com/drgost1/ring-mcp | homepage field and README credit | live (2026-11-16) |
| github.com/drgost1/fivem-testing-field-report | homepage field and README credit | live (2026-11-16) |
| github.com/drgost1/TufanSound | homepage field and README credit | live (2026-11-16) |
| github.com/drgost1/tufan-studio-website | homepage field | live (2026-11-16) |
| Tebex store | https://tufanstudio.tebex.io | in Organization schema `sameAs` |
| YouTube @tufanstudio_ts | | in Organization schema `sameAs` |
| GitHub profile (drgost1) | website field is empty | todo (profile setting, owner's call) |
| Instagram @tufan.studio | | todo: check it links the site |
| X @TufanStudios | | todo: check whether this account is ours before linking it anywhere |
