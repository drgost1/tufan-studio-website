// Roblox Studio MCP guides: setup, troubleshooting and comparison.
// Each guide targets one search intent so the pages don't compete with each other
// or with the /roblox-studio-mcp hub, which keeps "server and plugin".
//
// Facts come from Roblox's Studio MCP docs (create.roblox.com/docs/studio/mcp), each
// project's README and the Tufan-Blox-Bridge source, all checked on 2026-11-15.
// Inline text supports `code` and [label](href); see renderInline in GuideArticle.

import { BLOX_BRIDGE } from "@/lib/bloxBridge";

export type GuideBlock =
  | { kind: "p"; text: string }
  | { kind: "list"; items: readonly string[] }
  | { kind: "steps"; items: readonly string[] }
  | { kind: "code"; label: string; code: string }
  | { kind: "note"; text: string }
  | { kind: "table"; head: readonly string[]; rows: readonly (readonly string[])[] };

export type GuideSection = {
  id: string;
  heading: string;
  blocks: readonly GuideBlock[];
};

export type BloxGuide = {
  slug: string;
  cardTitle: string;
  cardSummary: string;
  metaTitle: string;
  metaDescription: string;
  kicker: string;
  titleLead: string;
  titleAccent: string;
  lead: string;
  published: string;
  updated: string;
  sections: readonly GuideSection[];
};

const HUB = `/${BLOX_BRIDGE.slug}`;
const SETUP_PATH = `${HUB}/setup`;
const FIX_PATH = `${HUB}/not-working`;
const BEST_PATH = `${HUB}/best-servers`;

const ROBLOX_DOCS = "https://create.roblox.com/docs/studio/mcp";
const ISSUES_URL = `${BLOX_BRIDGE.githubUrl}/issues`;

const BUILT_IN_JSON_WINDOWS = String.raw`{
  "mcpServers": {
    "Roblox_Studio": {
      "command": "cmd.exe",
      "args": ["/c", "%LOCALAPPDATA%\\Roblox\\mcp.bat"]
    }
  }
}`;

const BUILT_IN_COMMAND_MAC = "/Applications/RobloxStudio.app/Contents/MacOS/StudioMCP";

const BOTH_SERVERS_JSON = String.raw`{
  "mcpServers": {
    "Roblox_Studio": {
      "command": "cmd.exe",
      "args": ["/c", "%LOCALAPPDATA%\\Roblox\\mcp.bat"]
    },
    "tufan": {
      "command": "tufan-blox-bridge",
      "env": { "TUFAN_PROJECT": "C:/path/to/your/project" }
    }
  }
}`;

const VSCODE_JSON = String.raw`{
  "servers": {
    "tufan": {
      "type": "stdio",
      "command": "tufan-blox-bridge",
      "env": { "TUFAN_PROJECT": "C:/path/to/your/project" }
    }
  }
}`;

const CODEX_TOML = String.raw`[mcp_servers.tufan]
command = "tufan-blox-bridge"

[mcp_servers.tufan.env]
TUFAN_PROJECT = "C:/path/to/your/project"`;

const SETUP_GUIDE: BloxGuide = {
  slug: "setup",
  cardTitle: "Setup guide",
  cardSummary: "Connect Roblox Studio MCP to Claude Code, Claude Desktop, Codex, Cursor, Antigravity, Gemini CLI or VS Code.",
  metaTitle: "How to Connect Roblox Studio MCP to Claude, Codex and Cursor",
  metaDescription:
    "Roblox Studio MCP setup for Claude Code, Claude Desktop, Codex, Cursor, Antigravity, Gemini CLI and VS Code: the built-in server plus a free add-on.",
  kicker: "Roblox Studio MCP Setup",
  titleLead: "How to connect Roblox Studio MCP to",
  titleAccent: "Claude Code, Codex, Cursor and more",
  lead:
    "Roblox Studio ships with its own MCP server, and you can add a free one on top for snapshots, git and file sync. This guide sets up both, for every common AI client, in about five minutes.",
  published: "2026-11-15",
  updated: "2026-11-15",
  sections: [
    {
      id: "what-you-need",
      heading: "What you need",
      blocks: [
        {
          kind: "list",
          items: [
            "The latest version of Roblox Studio, on Windows or macOS.",
            "An MCP client: Claude Code, Claude Desktop, Codex CLI, Cursor, Antigravity, Gemini CLI or VS Code.",
            "[Node.js 18 or newer](https://nodejs.org), only if you add the Tufan plugin in step 2.",
          ],
        },
        {
          kind: "p",
          text: "MCP, the Model Context Protocol, is how AI coding tools call other software. A Roblox Studio MCP server gives your AI tools to read and change the place you have open, so it can write Luau, build instances and run play tests for you.",
        },
      ],
    },
    {
      id: "built-in-server",
      heading: "Step 1: Turn on Roblox's built-in Studio MCP server",
      blocks: [
        {
          kind: "steps",
          items: [
            "In Roblox Studio, open **Assistant**.",
            "Click **…** and choose **Manage MCP Servers**.",
            "Turn on **Enable Studio as MCP server**. A green indicator shows how many AI clients are connected.",
            "Under **Quick connect**, switch on your AI client. Roblox lists Antigravity, Codex CLI, Claude Code, Claude Desktop, Cursor, Gemini CLI and Visual Studio Code.",
            "Restart your AI client so it loads the new server.",
          ],
        },
        {
          kind: "note",
          text: "Your client isn't in the Quick connect list? Studio only lists clients that were installed when it started. Install the client, restart Studio, and look again.",
        },
        {
          kind: "p",
          text: "For any other MCP client, add the server by hand. The built-in server talks over stdio. This is the entry from [Roblox's documentation](" + ROBLOX_DOCS + ") for Windows:",
        },
        { kind: "code", label: "Built-in server, Windows (JSON)", code: BUILT_IN_JSON_WINDOWS },
        {
          kind: "p",
          text: "On macOS, use this as the command instead, with no arguments:",
        },
        { kind: "code", label: "Built-in server, macOS (command)", code: BUILT_IN_COMMAND_MAC },
        {
          kind: "p",
          text: "The built-in server is the one to use for play tests, viewport screenshots, simulated keyboard and mouse input, and Roblox's AI mesh, material and animation generation. Every one of its tools needs a `studio_id`, which your AI gets from `list_roblox_studios`.",
        },
      ],
    },
    {
      id: "tufan-add-on",
      heading: "Step 2: Add Tufan-Blox-Bridge (free, optional)",
      blocks: [
        {
          kind: "p",
          text: "The built-in server runs and sees your game. It doesn't keep your work safe or versioned. [Tufan-Blox-Bridge](" + HUB + ") is a free, MIT-licensed MCP server and Studio plugin that adds snapshots, a disk copy of your scripts and GUIs with history, git, a backdoor scanner and Luau linting. It runs alongside the built-in server and tells your AI which one to use for each job.",
        },
        { kind: "p", text: "Open a terminal in your Roblox project folder and run:" },
        { kind: "code", label: "Install Tufan-Blox-Bridge", code: BLOX_BRIDGE.installCommand },
        {
          kind: "list",
          items: [
            "It installs the MCP server globally, so the command `tufan-blox-bridge` works from anywhere.",
            "It copies the Studio plugin into your Plugins folder.",
            "It registers the server with Claude Code if the `claude` command is on your PATH, and with Cursor if the folder has a `.cursor` folder.",
            "For any other client, it prints the config to add. The sections below show it for each one.",
          ],
        },
        {
          kind: "p",
          text: "Restart Roblox Studio. If Studio asks whether the plugin may connect to `127.0.0.1`, allow it, because that is your own machine. Then open the **Tufan Studio** button in the toolbar. A green pill means your AI is connected.",
        },
        {
          kind: "note",
          text: "`TUFAN_PROJECT` is the folder where your scripts are mirrored and versioned. It defaults to the folder your AI client starts in, so you only need to set it for clients that don't start in your project, such as Claude Desktop. Use forward slashes in the path.",
        },
      ],
    },
    {
      id: "claude-code",
      heading: "Claude Code",
      blocks: [
        {
          kind: "p",
          text: "**Built-in server:** switch on Claude Code under Quick connect in Studio. **Tufan:** the setup command registers it for the folder you ran it in. To add it by hand:",
        },
        {
          kind: "code",
          label: "Claude Code",
          code: "claude mcp add tufan --env TUFAN_PROJECT=C:/path/to/your/project -- tufan-blox-bridge",
        },
        {
          kind: "p",
          text: "Run `claude mcp list` to check both servers, or type `/mcp` inside Claude Code to see their status.",
        },
      ],
    },
    {
      id: "claude-desktop",
      heading: "Claude Desktop",
      blocks: [
        {
          kind: "p",
          text: "**Built-in server:** switch on Claude Desktop under Quick connect. **By hand:** open Settings, then Developer, then Edit Config, and add both servers to `claude_desktop_config.json`. Claude Desktop has no project folder, so set `TUFAN_PROJECT` here.",
        },
        { kind: "code", label: "claude_desktop_config.json (Windows)", code: BOTH_SERVERS_JSON },
        {
          kind: "p",
          text: "Keep any servers you already have inside `mcpServers`, separated by commas, then fully quit and reopen Claude Desktop.",
        },
      ],
    },
    {
      id: "codex",
      heading: "Codex CLI",
      blocks: [
        {
          kind: "p",
          text: "**Built-in server:** switch on Codex CLI under Quick connect. **Tufan:** add it with one command:",
        },
        {
          kind: "code",
          label: "Codex CLI",
          code: "codex mcp add tufan --env TUFAN_PROJECT=C:/path/to/your/project -- tufan-blox-bridge",
        },
        { kind: "p", text: "Or add it to `~/.codex/config.toml`:" },
        { kind: "code", label: "config.toml", code: CODEX_TOML },
      ],
    },
    {
      id: "cursor",
      heading: "Cursor",
      blocks: [
        {
          kind: "p",
          text: "**Built-in server:** switch on Cursor under Quick connect. **Tufan:** create a `.cursor` folder in your project before running the setup command and it writes `.cursor/mcp.json` for you. To do it by hand, add the `tufan` entry from the Claude Desktop example to `.cursor/mcp.json` in your project, or to `~/.cursor/mcp.json` for every project.",
        },
      ],
    },
    {
      id: "antigravity",
      heading: "Antigravity",
      blocks: [
        {
          kind: "p",
          text: "**Built-in server:** switch on Antigravity under Quick connect. **Tufan:** Antigravity keeps MCP servers in `mcp_config.json`, under the same `mcpServers` key as the Claude Desktop example. Open it from the MCP servers screen in Antigravity's settings (older builds call it Manage MCP Servers, then View raw config), add the `tufan` entry, save and restart the agent.",
        },
      ],
    },
    {
      id: "gemini-cli",
      heading: "Gemini CLI",
      blocks: [
        {
          kind: "p",
          text: "**Built-in server:** switch on Gemini CLI under Quick connect. **Tufan:**",
        },
        {
          kind: "code",
          label: "Gemini CLI",
          code: "gemini mcp add -e TUFAN_PROJECT=C:/path/to/your/project tufan tufan-blox-bridge",
        },
        {
          kind: "p",
          text: "You can also add the `tufan` entry to the `mcpServers` object in Gemini CLI's `settings.json`.",
        },
      ],
    },
    {
      id: "vs-code",
      heading: "VS Code",
      blocks: [
        {
          kind: "p",
          text: "**Built-in server:** switch on Visual Studio Code under Quick connect. **Tufan:** VS Code uses a `servers` key instead of `mcpServers`. Add this to `.vscode/mcp.json` in your project:",
        },
        { kind: "code", label: ".vscode/mcp.json", code: VSCODE_JSON },
      ],
    },
    {
      id: "check-it-works",
      heading: "Check that it works",
      blocks: [
        {
          kind: "steps",
          items: [
            "Open a place in Roblox Studio. MCP tools work on the places you have open.",
            "In Studio, the built-in server's indicator under Manage MCP Servers should show at least one connected client, and the Tufan Studio pill should be green.",
            "Ask your AI: \"List the open Roblox Studio sessions.\" That uses the built-in server.",
            "Ask your AI: \"Use Tufan to run project_health on my place.\" You should get a count of instances, scripts and parts.",
          ],
        },
        {
          kind: "p",
          text: "Not connecting? The [troubleshooting guide](" + FIX_PATH + ") covers every error we've hit. Comparing options first? See the [best Roblox Studio MCP servers](" + BEST_PATH + ").",
        },
      ],
    },
  ],
};

const FIX_GUIDE: BloxGuide = {
  slug: "not-working",
  cardTitle: "Not working? Fixes",
  cardSummary: "Fix a Roblox Studio MCP server that won't connect, disconnects, times out or shows no tools.",
  metaTitle: "Roblox Studio MCP Not Working or Not Connecting? Fixes",
  metaDescription:
    "Fix Roblox Studio MCP errors: server not connecting, disconnected, no tools, timeouts, a missing mcp.bat or a blocked plugin. Built-in server and Tufan.",
  kicker: "Roblox Studio MCP Troubleshooting",
  titleLead: "Roblox Studio MCP not working?",
  titleAccent: "Fix it step by step",
  lead:
    "Most Roblox Studio MCP problems come down to a toggle that's off, a client that started before Studio, or a path that doesn't exist. Start with the checklist, then jump to the symptom you see.",
  published: "2026-11-15",
  updated: "2026-11-15",
  sections: [
    {
      id: "checklist",
      heading: "Start here: the one-minute checklist",
      blocks: [
        {
          kind: "steps",
          items: [
            "Update Roblox Studio. The MCP server needs the latest version.",
            "Check the toggle: Assistant, then **…**, then **Manage MCP Servers**, then **Enable Studio as MCP server**.",
            "Open a place. The tools act on open places, so an empty Studio start page gives your AI nothing to work on.",
            "Restart both Roblox Studio and your AI client after any config change. Most clients only read MCP config when they start.",
            "If you edited a JSON config, check it for a missing comma or bracket. One typo stops the whole file loading.",
          ],
        },
      ],
    },
    {
      id: "server-missing",
      heading: "The built-in server doesn't show up in my AI client",
      blocks: [
        {
          kind: "list",
          items: [
            "**Your client isn't in Quick connect.** Studio only lists clients that were installed when it started. Install the client, restart Studio, then switch it on under Quick connect.",
            "**The path is wrong.** On Windows the server is `%LOCALAPPDATA%\\Roblox\\mcp.bat`, run through `cmd.exe /c`. On macOS it is `/Applications/RobloxStudio.app/Contents/MacOS/StudioMCP`. Check the file exists (see below).",
            "**The config never loaded.** If you added the server next to others in `mcpServers`, each entry needs a comma between it and the next.",
            "**The client wasn't restarted.** Quit it fully, not just the window, and open it again.",
          ],
        },
        { kind: "p", text: "Check the Windows path in PowerShell. It should print `True`:" },
        { kind: "code", label: "PowerShell", code: 'Test-Path "$env:LOCALAPPDATA\\Roblox\\mcp.bat"' },
        {
          kind: "p",
          text: "If it prints `False`, update Studio and turn the MCP server toggle off and on again. The full setup for each client is in the [setup guide](" + SETUP_PATH + ").",
        },
      ],
    },
    {
      id: "no-studio",
      heading: "Connected, but tools fail or can't find Studio",
      blocks: [
        {
          kind: "list",
          items: [
            "**No place is open.** Open the place you want the AI to work on.",
            "**More than one Studio window is open.** Every built-in tool needs a `studio_id`. Ask your AI to call `list_roblox_studios` and pick the right window.",
            "**The indicator shows 0 clients.** The client didn't really connect. Restart it and watch the indicator under Manage MCP Servers.",
            "**You're in a play test.** Edits made while a play session runs change the running copy, not your saved place. Stop the play test first.",
          ],
        },
      ],
    },
    {
      id: "disconnected",
      heading: "The server disconnects in the middle of a session",
      blocks: [
        {
          kind: "p",
          text: "Restarting or updating Studio closes the connection, and your client may not reconnect on its own. Reconnect from the client: in Claude Code, type `/mcp` to see each server's status and reconnect it. In other clients, restart the session.",
        },
        {
          kind: "p",
          text: "If it drops while Studio stays open, check that only one copy of Studio is running the place, then restart Studio and the client together.",
        },
      ],
    },
    {
      id: "tufan-not-connecting",
      heading: "Tufan-Blox-Bridge isn't connecting",
      blocks: [
        {
          kind: "p",
          text: "Tufan has two parts: the MCP server your AI starts, and a Studio plugin that carries out each command. The pill on the Tufan Studio toolbar button shows whether they're talking.",
        },
        {
          kind: "list",
          items: [
            "**There's no Tufan Studio button.** The plugin isn't installed. Run `tufan-blox-bridge install-plugin`, then restart Studio.",
            "**The plugin was blocked from reaching 127.0.0.1.** The plugin talks to the server on your own machine at `127.0.0.1:58741`. If you denied Studio's permission prompt, open Manage Plugins in Studio and allow the plugin's HTTP access to `127.0.0.1`.",
            "**The server isn't registered properly.** In Claude Code, run `claude mcp get tufan`. The command should be `tufan-blox-bridge` or `npx -y tufan-blox-bridge`. If an argument got dropped, run `claude mcp remove tufan` and add it again.",
            "**Node.js is too old.** Run `node -v`. You need version 18 or newer.",
            "**The pill goes grey while you work.** When the plugin is offline, Tufan makes the script mirror read-only on purpose, so nothing on disk overwrites your place. It switches back when the plugin reconnects.",
          ],
        },
        {
          kind: "note",
          text: "Running several Claude or Cursor sessions at once is fine. The first server owns port 58741 and the others pass their commands through it, one at a time.",
        },
      ],
    },
    {
      id: "command-not-found",
      heading: "Windows: \"npx\" or \"tufan-blox-bridge\" isn't found",
      blocks: [
        {
          kind: "p",
          text: "Some clients can't start `npx` directly on Windows. Install the server once, globally, and point your client at the installed command:",
        },
        { kind: "code", label: "Install globally", code: "npm i -g tufan-blox-bridge" },
        {
          kind: "p",
          text: "Then use `tufan-blox-bridge` as the command in your MCP config. If your client still can't find it, restart it so it picks up the new PATH, or set the command to `cmd` with the arguments `/c npx -y tufan-blox-bridge`.",
        },
      ],
    },
    {
      id: "slow-or-timeouts",
      heading: "Calls are slow or time out on big jobs",
      blocks: [
        {
          kind: "p",
          text: "Roblox lets a plugin make about 500 HTTP requests a minute, which is roughly 240 Tufan calls. Past that, Tufan makes calls wait for the budget to refill instead of failing. For big builds, ask your AI to use `batch`, `create_tree` or `mass_edit`, which make thousands of changes in one call.",
        },
      ],
    },
    {
      id: "still-stuck",
      heading: "Still stuck?",
      blocks: [
        {
          kind: "list",
          items: [
            "For Tufan-Blox-Bridge, [open a GitHub issue](" + ISSUES_URL + ") with the output of the setup command and what the pill shows.",
            "For the built-in server, check [Roblox's Studio MCP documentation](" + ROBLOX_DOCS + ") and the Roblox Developer Forum.",
            "Setting up from scratch? Follow the [setup guide](" + SETUP_PATH + ") for your client.",
          ],
        },
      ],
    },
  ],
};

const BEST_GUIDE: BloxGuide = {
  slug: "best-servers",
  cardTitle: "Best servers compared",
  cardSummary: "Roblox's built-in server, Chrrxs, WEPPY and Tufan side by side: price, status and what each is best at.",
  metaTitle: "Best Roblox Studio MCP Servers in 2026, Compared",
  metaDescription:
    "An honest comparison of Roblox Studio MCP servers: Roblox's built-in server, Chrrxs, WEPPY and Tufan-Blox-Bridge, plus the archived ones to avoid.",
  kicker: "Roblox Studio MCP Comparison",
  titleLead: "The best Roblox Studio MCP servers",
  titleAccent: "compared for 2026",
  lead:
    "There are now four Roblox Studio MCP servers worth your time, and two archived ones that still rank in search. Here's what each one is good at, so you can pick the right pair for your game.",
  published: "2026-11-15",
  updated: "2026-11-15",
  sections: [
    {
      id: "disclosure",
      heading: "First, a disclosure",
      blocks: [
        {
          kind: "p",
          text: "We make Tufan-Blox-Bridge, so weigh our view with that in mind. Every claim below comes from Roblox's documentation or each project's own README, read on November 15, 2026. Where another server is better at something, we say so.",
        },
      ],
    },
    {
      id: "short-answer",
      heading: "The short answer",
      blocks: [
        {
          kind: "list",
          items: [
            "**Start with Roblox's built-in server.** It's free, already in Studio, and the only one with real play tests using a character, keyboard and mouse.",
            "**Add Chrrxs robloxstudio-mcp** if you want deep debugging of a running game, CPU and MicroProfiler captures, or AI help with developer products and game passes.",
            "**Add Tufan-Blox-Bridge** if you want AI edits you can undo: snapshots, your scripts and GUIs on disk with history, git, a backdoor scanner and Luau linting, all free.",
            "**Look at WEPPY** if you want a polished dashboard and a VS Code explorer, and you're happy to pay for Pro to get two-way sync and multi-place work.",
          ],
        },
      ],
    },
    {
      id: "at-a-glance",
      heading: "Roblox Studio MCP servers at a glance",
      blocks: [
        {
          kind: "table",
          head: ["Server", "Price and license", "Status", "Best at"],
          rows: [
            ["Roblox built-in Studio MCP", "Free, part of Studio", "Active", "Play tests, screenshots, input simulation, Roblox AI generation"],
            ["Chrrxs robloxstudio-mcp", "Free, MIT", "Active", "Live-game debugging, performance captures, monetization"],
            ["WEPPY Roblox MCP", "Free Basic, paid Pro", "Active", "Dashboard, VS Code explorer, multi-place (Pro)"],
            ["Tufan-Blox-Bridge", "Free, MIT", "Active", "Snapshots, disk mirror with history, git, backdoor scanning"],
            ["boshyxd robloxstudio-mcp", "Free, MIT", "Archived June 2026", "Replaced by the Chrrxs fork"],
            ["Roblox studio-rust-mcp-server", "Free", "Archived April 2026", "Replaced by the built-in server"],
          ],
        },
      ],
    },
    {
      id: "built-in",
      heading: "Roblox's built-in Studio MCP server",
      blocks: [
        {
          kind: "p",
          text: "Roblox builds an MCP server into Studio. You turn it on under Assistant, then Manage MCP Servers, and Quick connect sets up Antigravity, Codex CLI, Claude Code, Claude Desktop, Cursor, Gemini CLI or VS Code for you. Its tools cover script reading and multi-edits, searching the game tree, running Luau, play tests with console output and screenshots, simulated keyboard, mouse and character movement, and Roblox's own AI generation of meshes, materials, animations and avatars.",
        },
        {
          kind: "p",
          text: "Its published tool list has no snapshot and restore, no copy of your place on disk, no git and no backdoor scan. That's the gap the community servers fill.",
        },
        { kind: "p", text: "**Pick it if** you use AI in Studio at all. Everything else on this page runs alongside it." },
      ],
    },
    {
      id: "chrrxs",
      heading: "Chrrxs robloxstudio-mcp",
      blocks: [
        {
          kind: "p",
          text: "The actively maintained fork of boshyxd's server, which its original author now points to. It's MIT licensed and installs with one command that also installs its Studio plugin:",
        },
        {
          kind: "code",
          label: "Chrrxs robloxstudio-mcp (Claude Code)",
          code: "claude mcp add robloxstudio -- npx -y @chrrxs/robloxstudio-mcp@latest --auto-install-plugin",
        },
        {
          kind: "p",
          text: "Its strengths are debugging and profiling: running Luau in live server or client contexts, breakpoints, solo and multi-client play tests, CPU and MicroProfiler captures, and memory and scene cost analysis. With an Open Cloud key it can manage developer products, game passes and experience settings. A read-only Inspector edition is available too.",
        },
        { kind: "p", text: "**Pick it if** you spend your time chasing runtime bugs and frame drops." },
      ],
    },
    {
      id: "weppy",
      heading: "WEPPY Roblox MCP",
      blocks: [
        {
          kind: "p",
          text: "WEPPY pairs an MCP server and plugin with a web dashboard and a VS Code extension. It groups features into fewer, action-based tools to save tokens, validates Luau syntax after writes, and automates play tests. It installs with a script or a web installer.",
        },
        {
          kind: "p",
          text: "It uses its own WEPPY Software License rather than an open-source one. The Basic tier is free for personal and commercial use. Pro, which is paid, adds multi-place work, two-way project sync, Asset Library uploads and UI Studio.",
        },
        { kind: "p", text: "**Pick it if** you want the most polished interface and don't mind a subscription for sync." },
      ],
    },
    {
      id: "tufan",
      heading: "Tufan-Blox-Bridge (ours)",
      blocks: [
        {
          kind: "p",
          text: "A free, MIT-licensed MCP server and plugin with 87 tools, built as an add-on to the built-in server. It leaves play tests and screenshots to Roblox on purpose, and tells your AI which server to use for each job.",
        },
        {
          kind: "list",
          items: [
            "`snapshot` and `restore` checkpoint any part of your place and bring it back after a bad AI edit.",
            "Scripts sync both ways with files on disk, and GUIs, folders and models are saved as `.rbxm` with history, so `restore_from_mirror` brings back something a delete or Ctrl+Z wiped.",
            "12 git tools, off until you turn them on, including `git_recover` for deleted scripts.",
            "`scan_backdoors` checks free models for hidden `require` payloads, obfuscation and Discord webhooks.",
            "Selene, luau-lsp and StyLua run over your synced scripts.",
            "`batch`, `create_tree` and `mass_edit` make thousands of changes in one call.",
          ],
        },
        {
          kind: "p",
          text: "It's newer and smaller than the others, with 5 GitHub stars at the time of writing, and we've tested it on Windows only so far. A macOS installer is included but untested.",
        },
        {
          kind: "p",
          text: "**Pick it if** you let AI edit a real game and want a way back. [See how it works](" + HUB + ") or jump to the [setup guide](" + SETUP_PATH + ").",
        },
      ],
    },
    {
      id: "archived",
      heading: "Archived servers you'll still find in search",
      blocks: [
        {
          kind: "list",
          items: [
            "**Roblox/studio-rust-mcp-server** was Roblox's open-source reference server. Its README says it is no longer actively developed and recommends the server built into Studio. It was archived in April 2026.",
            "**boshyxd/robloxstudio-mcp** was archived in June 2026, and its author points users to the Chrrxs fork. It still has the most GitHub stars of any Roblox MCP server, at 499, which is why it keeps showing up.",
          ],
        },
        {
          kind: "p",
          text: "Both still work for old setups, but they won't get fixes when Studio changes. Pick an active server for anything new.",
        },
      ],
    },
    {
      id: "feature-table",
      heading: "Feature comparison",
      blocks: [
        {
          kind: "table",
          head: ["Feature", "Built-in", "Chrrxs", "WEPPY", "Tufan"],
          rows: [
            ["Play test automation", "Yes", "Yes, solo and multi-client", "Yes", "Left to the built-in server"],
            ["Viewport screenshots", "Yes", "Yes, plus video", "Not listed", "Left to the built-in server"],
            ["Debug a running game", "Yes", "Yes, with breakpoints", "Not listed", "Points the AI to the built-in server"],
            ["Scripts synced to files on disk", "Not listed", "Not listed", "Two-way in Pro", "Two-way, free"],
            ["Snapshot and restore", "Not listed", "Not listed", "Not listed", "Yes"],
            ["Git history", "Not listed", "Not listed", "Not listed", "12 tools"],
            ["Backdoor scanner", "Not listed", "Not listed", "Not listed", "Yes"],
            ["Luau checks", "Not listed", "Not listed", "Syntax check after writes", "Selene, luau-lsp, StyLua"],
            ["Read-only mode", "Not listed", "Inspector edition", "Not listed", "TUFAN_READONLY=1"],
            ["Performance", "Not listed", "CPU and MicroProfiler captures", "Not listed", "Static scan (scan_perf)"],
            ["AI asset generation", "Meshes, materials, animations, avatars", "Not listed", "Yes, via Open Cloud", "Meshy, with your own key"],
            ["Price", "Free", "Free", "Free Basic, paid Pro", "Free"],
          ],
        },
        {
          kind: "p",
          text: "\"Not listed\" means the feature isn't in that project's README or documentation. It may exist and not be documented, so check the project before ruling it out.",
        },
      ],
    },
    {
      id: "more-than-one",
      heading: "Can you run more than one?",
      blocks: [
        {
          kind: "p",
          text: "Yes, and most people should: the built-in server plus one community server covers almost everything. Running two community servers on the same place also works, but your AI then sees two sets of overlapping tools, which costs context and invites mixed-up calls. Pick the one whose strengths match how you work.",
        },
        {
          kind: "p",
          text: "Ready to set up? The [setup guide](" + SETUP_PATH + ") covers the built-in server and Tufan for every common AI client, and the [troubleshooting guide](" + FIX_PATH + ") helps if something won't connect.",
        },
      ],
    },
    {
      id: "method",
      heading: "How we compared",
      blocks: [
        {
          kind: "p",
          text: "We read Roblox's [Studio MCP documentation](" + ROBLOX_DOCS + ") and each project's README on GitHub on November 15, 2026. Star counts were taken the same day: boshyxd 499, Chrrxs 371, WEPPY 78, Tufan-Blox-Bridge 5. These projects change fast, so if something here is out of date, [tell us on GitHub](" + ISSUES_URL + ") and we'll fix it.",
        },
      ],
    },
  ],
};

export const BLOX_GUIDES = {
  [SETUP_GUIDE.slug]: SETUP_GUIDE,
  [FIX_GUIDE.slug]: FIX_GUIDE,
  [BEST_GUIDE.slug]: BEST_GUIDE,
} as const satisfies Record<string, BloxGuide>;

export const BLOX_GUIDE_LIST: readonly BloxGuide[] = [SETUP_GUIDE, FIX_GUIDE, BEST_GUIDE];

export function guidePath(guide: BloxGuide): string {
  return `${HUB}/${guide.slug}`;
}
