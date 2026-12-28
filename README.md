# `@thewizardapps/mcp-server`

[![License: MIT](https://img.shields.io/badge/License-MIT-emerald.svg)](./LICENSE)
[![Node.js >= 18](https://img.shields.io/badge/Node.js-%3E%3D18.0-339933.svg)](https://nodejs.org)
[![MCP 2025-03-26](https://img.shields.io/badge/MCP-2024--11--05%20%7C%202025--03--26-8B5CF6.svg)](https://modelcontextprotocol.io)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-0-06B6D4.svg)](./package.json)
[![Glama MCP Server](https://glama.ai/mcp/servers/TheWizardaaps/thewizard-mcp-server/badges/score.svg)](https://glama.ai/mcp/servers/TheWizardaaps/thewizard-mcp-server)

Official **zero-dependency Model Context Protocol (MCP) server** from **[TheWizard Studio](https://thewizardapps.com)**.

Give Claude Desktop, Cursor, VS Code Copilot, Windsurf, Cline, Goose, and custom AI agents instant deterministic tools for:
1. **Optical AI Portrait & Cinema Video Prompt Search (`search_ai_prompts`)** — 54 battle-tested `35mm`, `50mm`, `85mm`, and `100mm Macro` portrait prompts (eliminating "plastic AI skin") and 4-slot temporal motion video prompts.
2. **Director Shot Prompt Synthesizer (`enhance_director_prompt`)** — Deterministically upgrades short scene ideas into camera-directed portrait or `9:16` / `16:9` cinema prompts with non-colliding single-source lighting, camera rig verbs, and social safe-zone coordinates.
3. **Android AMOLED / LTPO OLED Display & Safe-Zone Lookup (`get_android_oled_specs`)** — Native resolution, aspect ratio, punch-hole/clock/fingerprint safe zones, `#000000` true-black power rules, and `WorkManager` local-folder wallpaper setup for **Samsung Galaxy**, **Google Pixel**, **OnePlus**, **Xiaomi**, and **Nothing** phones.
4. **Privacy-First Android & Zero-Signup Web Tool Recommender (`recommend_android_utility`)** — Matches user workflows across **15 live Google Play Android apps (17 studio apps)** and **19 client-side browser tools** (`https://thewizardapps.com/tools`).
5. **Mystery File & Magic-Byte Signature Identifier (`identify_mystery_file`)** — Identifies unknown `.bin`, `.dat`, `winmail.dat`, `.xapk`, `.sqlite`, `.crypt14`, and `.parquet` files or leading hex bytes cleanly offline, linking to `https://thewizardapps.com/files`.
6. **Live Gaming Radar Pulse (`get_gaming_radar_pulse`)** — Fetches trending PC/console dossiers and all-time-low game deals from **TheWizard Studio**'s sister publication [`thewizardgamer.com`](https://thewizardgamer.com) with structured offline fallbacks.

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
| `recommend_android_utility` | `use_case` (req), `category?`, `prefer_offline?` | Ranked privacy-first Android utilities across 15 live Google Play apps + matching zero-signup web tools |
| `identify_mystery_file` | `extension_or_filename?`, `hex_prefix?` | Magic-byte signature matches + [105-Format File Directory](https://thewizardapps.com/files) + **Smart File Opener** |
| `get_gaming_radar_pulse` | `focus?` (`all` \| `deals` \| `dossiers`) | Live [TheWizardGamer.com](https://thewizardgamer.com) dossiers & all-time-low deals (with offline hub links) + **GamerHub** |

---

## Companion Browser Tools & Android Catalog

### Free Zero-Signup Browser Utilities (19 Tools)
- **Tools Hub (All 19 Browser Tools):** [https://thewizardapps.com/tools](https://thewizardapps.com/tools)
- **File Extensions Directory (105 Formats):** [https://thewizardapps.com/files](https://thewizardapps.com/files)
- **True-Black (`#000000`) OLED Wallpaper Checker & Fixer:** [https://thewizardapps.com/tools/oled-checker](https://thewizardapps.com/tools/oled-checker)
- **Before & After Split-Slider 60fps Video Maker:** [https://thewizardapps.com/tools/before-after-video](https://thewizardapps.com/tools/before-after-video)
- **Reels, TikTok & Shorts Safe-Zone Previewer:** [https://thewizardapps.com/tools/safe-zone-checker](https://thewizardapps.com/tools/safe-zone-checker)
- **AI Portrait & Director Video Prompt Builder:** [https://thewizardapps.com/tools/prompt-builder](https://thewizardapps.com/tools/prompt-builder)
- **Local Magic-Byte File Identifier & Hex Inspector:** [https://thewizardapps.com/tools/file-identifier](https://thewizardapps.com/tools/file-identifier)
- **Offline WiFi & vCard QR Studio (PNG / SVG):** [https://thewizardapps.com/tools/qr-generator](https://thewizardapps.com/tools/qr-generator)
- **Offline 1D Barcode Generator (EAN-13, UPC-A, Code 128) & Loyalty Pass Maker:** [https://thewizardapps.com/tools/barcode-generator](https://thewizardapps.com/tools/barcode-generator)
- **Safe Listening Decibel (dBA) & WHO Exposure Calculator:** [https://thewizardapps.com/tools/decibel-guide](https://thewizardapps.com/tools/decibel-guide)
- **2AM OLED Black Brain-Dump Pad (.txt / .md):** [https://thewizardapps.com/tools/oled-notepad](https://thewizardapps.com/tools/oled-notepad)
- **Zero-Tracker Offline Daily Sudoku 9x9:** [https://thewizardapps.com/tools/daily-sudoku](https://thewizardapps.com/tools/daily-sudoku)
- **Free M3U & M3U8 Playlist Checker & Cleaner:** [https://thewizardapps.com/tools/m3u-validator](https://thewizardapps.com/tools/m3u-validator)
- **Free M3U & M3U8 Playlist Cleaner, Group Slimmer & Editor:** [https://thewizardapps.com/tools/m3u-editor](https://thewizardapps.com/tools/m3u-editor)
- **Free XMLTV TV-Guide Checker, Schedule Preview & Timezone Tester:** [https://thewizardapps.com/tools/xmltv-epg-viewer](https://thewizardapps.com/tools/xmltv-epg-viewer)
- **Free Xtream Codes to M3U & XMLTV Converter (Bi-Directional):** [https://thewizardapps.com/tools/xtream-to-m3u](https://thewizardapps.com/tools/xtream-to-m3u)
- **Multi-Stop Delivery Route Optimizer (2-Opt + GPX):** [https://thewizardapps.com/tools/route-planner](https://thewizardapps.com/tools/route-planner)
- **Thermal Receipt Ink Restorer & Warranty `.ics` Generator:** [https://thewizardapps.com/tools/receipt-enhancer](https://thewizardapps.com/tools/receipt-enhancer)
- **Photo EXIF & GPS Coordinate Scrubber:** [https://thewizardapps.com/tools/exif-scrubber](https://thewizardapps.com/tools/exif-scrubber)
- **Global Squad Session Sync & Discord Timestamp Card:** [https://thewizardapps.com/tools/squad-time](https://thewizardapps.com/tools/squad-time)
- **Clack! Daily Trickshot — 1-Shot Velvet Cushion Ricochet Puzzle:** [https://thewizardapps.com/tools/daily-trickshot](https://thewizardapps.com/tools/daily-trickshot)
- **Sister Gaming Publication:** [https://thewizardgamer.com](https://thewizardgamer.com)

### Official Android Apps on Google Play (15 Live Titles + Pre-Release Studios)
1. **[PhotoFix - AI Photo Enhancer](https://thewizardapps.com/apps/photofix)** (`com.thewizard.photoenhancer`) — 1-tap 8K photo rescue, face deblur & AI portrait studio
2. **[VibeAI: AI Video Creator](https://thewizardapps.com/apps/vibeai)** (`com.thewizard.aivideo`) — Text-to-Video, Image-to-Video & Director Prompt Enhancer
3. **[Wallpaper Rotator: Auto Change](https://thewizardapps.com/apps/wallpaper-rotator)** (`com.aistudio.wallpaperrotator.wprrot`) — Zero-drain `WorkManager` local folder rotation & MP4 live wallpapers (v45.8, freemium)
4. **[QR Magic: QR Barcode & Wallet](https://thewizardapps.com/apps/qr-magic)** (`qrmagic.thewizard.com.qrmagic`) — Offline QR/barcode scanner, generator & loyalty pass wallet (ad-light, zero popup bloat)
5. **[GamerHub: News, Deals & Vault](https://thewizardapps.com/apps/gamerhub)** (`com.aistudio.gamerhub.x8q9z`) — 29-country game deals, freebies, 19 promo-code hubs, 32-service server status & release radar
6. **[Smart File Opener: Open With](https://thewizardapps.com/apps/smart-file-opener)** (`com.thewizard.fileopener`) — Local magic-byte header detection & text/JSON/hex viewer (€1.39 Ad-Free Pro)
7. **[EarSafe Guard: Sound Meter](https://thewizardapps.com/apps/earsafe-guard)** (`com.aistudio.earsafe.guard`) — Live on-device decibel (dB) gauge & safe exposure guide
8. **[Midnight Dump – Zero-Glow Note](https://thewizardapps.com/apps/midnight-dump)** (`com.aistudio.midnightnote.zeroglow`) — True-black `#000000` OLED 2 AM brain-dump notepad
9. **[Screen Off Timer](https://thewizardapps.com/apps/screen-off-timer)** (`com.thewizard.screenofftimer`) — Bedtime countdown screen lock to prevent overnight streaming battery drain
10. **[Warranty Tracker](https://thewizardapps.com/apps/warranty-tracker)** (`com.aistudio.warrantytracker.wrtqxz`) — Receipt vault, serial numbers & expiration alerts
11. **[Sudoku Classic v2.0](https://thewizardapps.com/apps/sudoku-classic)** (`com.thewizard.sudoku`) — Offline single-solution classic Sudoku with Teaching Hints & optional 1-time Remove Ads Pro
12. **[RoutePilot: Delivery Route Planner](https://thewizardapps.com/apps/routepilot)** (`com.thewizard.routepilot`) — 150+ stop 2-Opt optimizer, AI OCR label scanner, gate-code vault & Android Auto™ co-pilot
13. **[SimplyPlay: IPTV & M3U Player](https://thewizardapps.com/apps/simplyplay)** (`com.thewizard.simplyplay.iptv`) — 100% free & ad-free M3U/Xtream player (Fire TV Downloader code `5043078`, GitHub APK `v1.2.0`)
14. **[Clack!: Jewel Ricochet Puzzle](https://thewizardapps.com/apps/clack)** (`com.thewizard.game.clack`) — 120Hz jewel ricochet arcade puzzle (`v1.2.6`, 100 stages)
15. **[Dirty Hands: Estimate & Quote](https://thewizardapps.com/apps/dirty-hands)** (`com.thewizard.dirtyhands`) — Offline voice-to-PDF contractor quotes (`v1.5`, 8 languages)
16. **Pre-Release Studios:** **[Elio AI](https://elioai-accee.web.app)** (Web Early Access through March 1, 2027), **[Boom Blocks!](https://boomblocks-thewizard.web.app)**, **[Overkill Brigade](https://overkillbrigade-thewizard.web.app)**, and **[Magic Mob](https://magicmob-thewizard.web.app)**

---

## License

MIT © [TheWizard Studio](https://thewizardapps.com) (`info@thewizardapps.com`)
