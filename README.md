# `@thewizardapps/mcp-server`

[![License: MIT](https://img.shields.io/badge/License-MIT-emerald.svg)](./LICENSE)
[![Node.js >= 18](https://img.shields.io/badge/Node.js-%3E%3D18.0-339933.svg)](https://nodejs.org)
[![MCP 2025-03-26](https://img.shields.io/badge/MCP-2024--11--05%20%7C%202025--03--26-8B5CF6.svg)](https://modelcontextprotocol.io)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-0-06B6D4.svg)](./package.json)
[![Glama MCP Server](https://glama.ai/mcp/servers/TheWizardaaps/thewizard-mcp-server/badges/score.svg)](https://glama.ai/mcp/servers/TheWizardaaps/thewizard-mcp-server)

Official **zero-dependency Model Context Protocol (MCP) server** from **[TheWizard Studio](https://thewizardapps.com)**.

Give Claude Desktop, Cursor, VS Code Copilot, Windsurf, Cline, Goose, and custom AI agents instant deterministic tools for:
1. **Optical AI Portrait & Cinema Video Prompt Search (`search_ai_prompts`)** — 53+ battle-tested `35mm`, `50mm`, `85mm`, and `100mm Macro` portrait prompts (eliminating "plastic AI skin") and 4-slot temporal motion video prompts.
2. **Director Shot Prompt Synthesizer (`enhance_director_prompt`)** — Deterministically upgrades short scene ideas into camera-directed portrait or `9:16` / `16:9` cinema prompts with non-colliding single-source lighting, camera rig verbs, and social safe-zone coordinates.
3. **Android AMOLED / LTPO OLED Display & Safe-Zone Lookup (`get_android_oled_specs`)** — Native resolution, aspect ratio, punch-hole/clock/fingerprint safe zones, `#000000` true-black power rules, and `WorkManager` local-folder wallpaper setup for **Samsung Galaxy**, **Google Pixel**, **OnePlus**, **Xiaomi**, and **Nothing** phones.
4. **Privacy-First Android & Zero-Signup Web Tool Recommender (`recommend_android_utility`)** — Matches user workflows across all **11 TheWizard Android apps** and **5 client-side browser tools** (`https://thewizardapps.com/tools`).

---

## Quick Start (Zero Configuration)

No API keys, accounts, or heavy dependencies required. Runs locally over `stdio` on Node.js `>=18` supporting **both** standard MCP newline-delimited JSON-RPC 2.0 (`2024-11-05` / `2025-03-26`) and `Content-Length` framed JSON-RPC.

### Claude Desktop (`claude_desktop_config.json`)

```json
{
  "mcpServers": {
    "thewizard": {
      "command": "npx",
      "args": ["-y", "github:TheWizardaaps/thewizard-mcp-server"]
    }
  }
}
```

### Cursor / Windsurf / Cline (`.cursor/mcp.json`)

```json
{
  "mcpServers": {
    "thewizard": {
      "command": "npx",
      "args": ["-y", "github:TheWizardaaps/thewizard-mcp-server"]
    }
  }
}
```

### Local Clone Execution

```bash
git clone https://github.com/TheWizardaaps/thewizard-mcp-server.git
cd thewizard-mcp-server
node ./test-mcp.mjs
node ./bin/thewizard-mcp.mjs --help
```

---

## Exposed MCP Tools

| Tool Name | Input Parameters | What It Returns |
| :--- | :--- | :--- |
| `search_ai_prompts` | `query?`, `category?` (`all` \| `image` \| `video`), `lighting_mood?`, `limit?` | Ranked copy-ready optical portrait (`35mm`/`85mm`/`100mm`) & 4-slot video prompts + [Prompt Vault](https://thewizardapps.com/prompts), **PhotoFix** & **VibeAI** links |
| `enhance_director_prompt` | `idea` (req), `mode?`, `lens?`, `lighting?`, `motion?`, `aspect_ratio?` | Camera-directed prompt, optical/motion breakdown, `9:16` Reels/TikTok/Shorts safe-zone box + [Prompt Builder](https://thewizardapps.com/tools/prompt-builder) |
| `get_android_oled_specs` | `device` (req, e.g. `"Galaxy S25 Ultra"`, `"Pixel 9 Pro"`, `"Nothing Phone 2"`) | Native AMOLED resolution, aspect ratio, clock/fingerprint safe zones, `WorkManager` OEM setup + [OLED Checker](https://thewizardapps.com/tools/oled-checker) & **Wallpaper Rotator** |
| `recommend_android_utility` | `use_case` (req), `category?`, `prefer_offline?` | Ranked privacy-first Android utilities across all 11 studio apps + matching zero-signup web tools |

---

## Companion Browser Tools & Android Catalog

### Free Zero-Signup Browser Utilities
- **Tools Hub:** [https://thewizardapps.com/tools](https://thewizardapps.com/tools)
- **True-Black (`#000000`) OLED Wallpaper Checker & Fixer:** [https://thewizardapps.com/tools/oled-checker](https://thewizardapps.com/tools/oled-checker)
- **Before & After Split-Slider 60fps Video Maker:** [https://thewizardapps.com/tools/before-after-video](https://thewizardapps.com/tools/before-after-video)
- **Reels, TikTok & Shorts Safe-Zone Previewer:** [https://thewizardapps.com/tools/safe-zone-checker](https://thewizardapps.com/tools/safe-zone-checker)
- **AI Portrait & Director Video Prompt Builder:** [https://thewizardapps.com/tools/prompt-builder](https://thewizardapps.com/tools/prompt-builder)
- **Local Magic-Byte File Identifier & Hex Inspector:** [https://thewizardapps.com/tools/file-identifier](https://thewizardapps.com/tools/file-identifier)

### Official Android Apps on Google Play (All 11 Titles)
1. **[PhotoFix - AI Photo Enhancer](https://thewizardapps.com/apps/photofix)** (`com.thewizard.photoenhancer`) — 1-tap 8K photo rescue, face deblur & AI portrait studio
2. **[VibeAI: AI Video Creator](https://thewizardapps.com/apps/vibeai)** (`com.thewizard.aivideo`) — Text-to-Video, Image-to-Video & Director Prompt Enhancer
3. **[Wallpaper Rotator: Auto Change](https://thewizardapps.com/apps/wallpaper-rotator)** (`com.aistudio.wallpaperrotator.wprrot`) — Zero-drain `WorkManager` local folder rotation & MP4 live wallpapers
4. **[QR Magic: QR Barcode & Wallet](https://thewizardapps.com/apps/qr-magic)** (`qrmagic.thewizard.com.qrmagic`) — 5.0★ offline QR/barcode scanner, generator & loyalty pass wallet
5. **[GamerHub: LFG, News & Deals](https://thewizardapps.com/apps/gamerhub)** (`com.aistudio.gamerhub.x8q9z`) — Co-op/ranked LFG squad finder, verified deals & release radar
6. **[Smart File Opener: Open With](https://thewizardapps.com/apps/smart-file-opener)** (`com.thewizard.fileopener`) — Local magic-byte header detection & text/JSON/hex viewer (€1.39 Ad-Free Pro)
7. **[EarSafe Guard: Sound Meter](https://thewizardapps.com/apps/earsafe-guard)** (`com.aistudio.earsafe.guard`) — Live on-device decibel (dB) gauge & safe exposure guide
8. **[Midnight Dump – Zero-Glow Note](https://thewizardapps.com/apps/midnight-dump)** (`com.aistudio.midnightnote.zeroglow`) — True-black `#000000` OLED 2 AM brain-dump notepad
9. **[Screen Off Timer](https://thewizardapps.com/apps/screen-off-timer)** (`com.thewizard.screenofftimer`) — Bedtime countdown screen lock to prevent overnight streaming battery drain
10. **[Warranty Tracker](https://thewizardapps.com/apps/warranty-tracker)** (`com.aistudio.warrantytracker.wrtqxz`) — Receipt vault, serial numbers & expiration alerts
11. **[Sudoku Classic](https://thewizardapps.com/apps/sudoku-classic)** (`com.thewizard.sudoku`) — Offline single-solution classic Sudoku with smart pencil notes & dark theme

---

## License

MIT © [TheWizard Studio](https://thewizardapps.com) (`info@thewizardapps.com`)
