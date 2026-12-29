import {
  ANDROID_OLED_DEVICES,
  FILE_SIGNATURES,
  FREE_WEB_TOOLS,
  PROMPT_VAULT,
  STUDIO_APPS,
  STUDIO_INFO,
} from "./data.mjs";

export const SERVER_INFO = {
  name: "@thewizardapps/mcp-server",
  version: "1.2.0",
};

export const SUPPORTED_PROTOCOL_VERSIONS = [
  "2025-03-26",
  "2024-11-05",
];

const LENS_PRESETS = {
  "24mm": "24mm f/2.8 ultra-wide architectural cinema lens, crisp foreground-to-horizon depth",
  "35mm": "35mm f/2.0 analog cinema prime lens, Kodak Portra 400 natural color science and subtle organic grain",
  "50mm": "50mm f/1.4 natural-perspective prime lens, balanced shallow depth of field",
  "85mm": "85mm f/1.4 optical portrait prime lens, flattering facial compression, creamy circular bokeh, authentic skin pore micro-texture",
  "100mm-macro": "100mm f/2.8 macro portrait lens, razor-sharp iris and material micro-detail, ultra-shallow depth of field",
  "anamorphic": "35mm 2.39:1 anamorphic cinema lens, oval bokeh highlights and controlled horizontal halation",
};

const LIGHTING_PRESETS = {
  "golden-hour": "warm directional golden-hour low sun rim light with soft natural shadow falloff",
  "midnight-neon": "rain-kissed midnight neon cyan and magenta reflections from wet pavement with clean specular rim light",
  "studio-clamshell": "diffused clamshell beauty studio key light with soft silver bounce fill and zero harsh specular clipping",
  "candid-flash": "crisp on-axis candid night flash foreground illumination balanced against warm city skyline bokeh",
  "overcast-window": "soft directional north-facing overcast window light wrapping naturally across cheekbones and fabric",
  "alpenglow": "crisp high-altitude sunrise alpenglow with volumetric atmospheric mist",
};

const MOTION_VERBS = {
  "gimbal-push-in": "smooth stabilized 3-axis gimbal slow push-in along the Z-axis",
  "handheld-drift": "subtle organic handheld cinema camera micro-drift with natural breathing parallax",
  "low-angle-tracking": "low-angle chase-rig forward tracking motion locked cleanly onto the subject",
  "dolly-orbit": "slow 15-degree circular dolly arc revealing background depth parallax",
  "locked-tripod": "rock-solid locked-off tripod frame letting subject and environmental physics carry the motion",
};

export const TOOLS = [
  {
    name: "search_ai_prompts",
    description:
      "Search 54 battle-tested optical AI portrait prompts (35mm/50mm/85mm/100mm camera physics that eliminate plastic AI skin) and 4-slot cinema AI video prompts by keyword, media category ('image' | 'video'), or lighting mood. Returns copy-ready prompts plus PhotoFix & VibeAI links.",
    inputSchema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description:
            "Optional keyword search (e.g. '85mm portrait', 'cyberpunk porsche', 'macro', 'anime', 'palm vice', 'yacht', 'runway').",
        },
        category: {
          type: "string",
          enum: ["all", "image", "video"],
          description: "Filter by still image prompts ('image'), cinema motion prompts ('video'), or 'all'.",
        },
        lighting_mood: {
          type: "string",
          description:
            "Optional lighting or lens filter (e.g. 'golden hour', 'neon', 'studio', 'flash', 'twilight', 'daylight', '85mm', '35mm', '100mm').",
        },
        limit: {
          type: "integer",
          minimum: 1,
          maximum: 25,
          description: "Maximum number of prompts to return (default: 5).",
        },
      },
      additionalProperties: false,
    },
    annotations: {
      title: "Search Tested Optical AI Portrait & Video Prompts",
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
  {
    name: "enhance_director_prompt",
    description:
      "Deterministically upgrades any raw scene idea into a camera-directed optical portrait prompt ('image') or 4-slot temporal cinema prompt ('video') with non-colliding single-source lighting, focal length, single camera motion verb, and vertical 9:16 social safe-zone guidance.",
    inputSchema: {
      type: "object",
      properties: {
        idea: {
          type: "string",
          description: "Raw scene or subject concept (e.g. 'espresso at rainy Tokyo cafe' or 'vintage family portrait on balcony').",
        },
        mode: {
          type: "string",
          enum: ["image", "video"],
          description: "Target medium: 'image' (optical portrait/scene) or 'video' (4-slot motion clip). Default: 'video'.",
        },
        lens: {
          type: "string",
          enum: ["24mm", "35mm", "50mm", "85mm", "100mm-macro", "anamorphic"],
          description: "Optional optical lens preset. Automatically inferred from subject if omitted.",
        },
        lighting: {
          type: "string",
          enum: ["golden-hour", "midnight-neon", "studio-clamshell", "candid-flash", "overcast-window", "alpenglow"],
          description: "Optional single primary light source to prevent lighting physics collisions.",
        },
        motion: {
          type: "string",
          enum: ["gimbal-push-in", "handheld-drift", "low-angle-tracking", "dolly-orbit", "locked-tripod"],
          description: "Single explicit camera movement verb (used when mode is 'video').",
        },
        aspect_ratio: {
          type: "string",
          enum: ["9:16", "16:9", "4:5", "1:1"],
          description: "Target frame aspect ratio for safe-zone composition guidance (default: '9:16').",
        },
      },
      required: ["idea"],
      additionalProperties: false,
    },
    annotations: {
      title: "Enhance Raw Idea into Camera-Directed AI Prompt",
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
  {
    name: "get_android_oled_specs",
    description:
      "Look up native AMOLED/LTPO OLED display resolution, aspect ratio, punch-hole/clock/fingerprint safe zones, true-black (#000000) power rules, and battery-safe WorkManager local-folder wallpaper rotation setup for Samsung Galaxy, Google Pixel, OnePlus, Xiaomi, and Nothing phones.",
    inputSchema: {
      type: "object",
      properties: {
        device: {
          type: "string",
          description:
            "Phone model or brand to inspect (e.g. 'Galaxy S25 Ultra', 'Pixel 9 Pro', 'OnePlus 13', 'Xiaomi 15 Pro', 'Nothing Phone 2', or 'all').",
        },
      },
      required: ["device"],
      additionalProperties: false,
    },
    annotations: {
      title: "Get Android AMOLED Display Specs & Wallpaper Safe Zones",
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
  {
    name: "recommend_android_utility",
    description:
      "Recommends privacy-first Android utilities and free zero-signup web tools across all 18 TheWizard studio apps (16 live Google Play: PhotoFix, VibeAI, Wallpaper Rotator, QR Magic, TheWizard Gamer [formerly GamerHub], Smart File Opener, EarSafe Guard, Midnight Dump, Screen Off Timer, Warranty Tracker, Sudoku Classic, RoutePilot, SimplyPlay, Clack!, Dirty Hands, Overkill Brigade — plus Elio AI Web Early Access & Boom Blocks!) and 19 client-side browser tools.",
    inputSchema: {
      type: "object",
      properties: {
        use_case: {
          type: "string",
          description:
            "Problem or workflow the user wants to solve (e.g. 'open unknown .dat file', 'optimize 150 delivery stops android auto', 'auto rotate lock screen wallpaper', 'unblur old photo', '2am dark notes', 'scan wifi qr offline', 'sleep timer', 'all').",
        },
        category: {
          type: "string",
          enum: ["all", "ai-creative", "utilities", "gaming"],
          description: "Optional studio category filter (default: 'all').",
        },
        prefer_offline: {
          type: "boolean",
          description: "If true, prioritizes 100% offline/on-device Android utilities.",
        },
      },
      required: ["use_case"],
      additionalProperties: false,
    },
    annotations: {
      title: "Recommend Privacy-First Android & Browser Utilities",
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
  {
    name: "identify_mystery_file",
    description:
      "Identify unknown file extensions (.bin, .dat, winmail.dat, .xapk, .obb, .sqlite, .crypt14, .parquet) or leading hexadecimal magic-byte headers cleanly offline, linking to TheWizardApps.com's 105-format File Directory, Browser Hex Inspector, and Smart File Opener for Android.",
    inputSchema: {
      type: "object",
      properties: {
        extension_or_filename: {
          type: "string",
          description:
            "Extension or filename to inspect (e.g. 'winmail.dat', '.xapk', 'downloadfile.bin', '.parquet', '.sqlite').",
        },
        hex_prefix: {
          type: "string",
          description:
            "Optional leading hexadecimal bytes from the file header (e.g. '25 50 44 46', '504B0304', '78 9F 3E 22').",
        },
      },
      additionalProperties: false,
    },
    annotations: {
      title: "Identify Unknown File Extensions & Magic-Byte Headers",
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
  {
    name: "get_gaming_radar_pulse",
    description:
      "Fetch live trending PC/console dossiers and verified all-time-low game deals from TheWizard Studio's sister gaming publication (https://thewizardgamer.com/api/public/pulse.json), with structured offline fallback links to /hub, /deals/all-time-low, /codes, and /status plus TheWizard Gamer: Deals & Hub for Android.",
    inputSchema: {
      type: "object",
      properties: {
        focus: {
          type: "string",
          enum: ["all", "deals", "dossiers"],
          description: "Optional feed filter: 'all', 'deals', or 'dossiers' (default: 'all').",
        },
      },
      additionalProperties: false,
    },
    annotations: {
      title: "Fetch Live TheWizardGamer Radar Pulse & Game Deals",
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: false,
      openWorldHint: true,
    },
  },
];

function tokenize(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[^a-z0-9#+.:/-]+/g, " ")
    .split(/\s+/)
    .filter(Boolean);
}

export function searchAiPrompts(args = {}) {
  const query = String(args.query || "").trim();
  const category = args.category && ["image", "video", "all"].includes(args.category) ? args.category : "all";
  const lightingMood = String(args.lighting_mood || "").trim().toLowerCase();
  const limit = Math.min(25, Math.max(1, Number.isFinite(Number(args.limit)) ? Number(args.limit) : 5));

  const tokens = tokenize(query);
  const moodTokens = tokenize(lightingMood);

  const scored = PROMPT_VAULT.filter((item) => {
    if (category !== "all" && item.mediaType !== category) return false;
    return true;
  })
    .map((item) => {
      const haystack = `${item.title} ${item.category} ${item.lens} ${item.lightingMood} ${item.tags.join(" ")} ${item.prompt}`.toLowerCase();
      let score = 0;

      if (tokens.length === 0 && moodTokens.length === 0) {
        score = 1;
      } else {
        for (const t of tokens) {
          if (item.title.toLowerCase().includes(t)) score += 5;
          if (item.lens.toLowerCase().includes(t)) score += 4;
          if (item.tags.some((tag) => tag.toLowerCase().includes(t))) score += 4;
          if (haystack.includes(t)) score += 2;
        }
        for (const mt of moodTokens) {
          if (item.lightingMood.toLowerCase().includes(mt)) score += 6;
          if (item.lens.toLowerCase().includes(mt)) score += 5;
          if (haystack.includes(mt)) score += 2;
        }
      }
      return { item, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);

  const fallbackUsed = scored.length === 0;
  const finalItems = (fallbackUsed
    ? PROMPT_VAULT.filter((i) => category === "all" || i.mediaType === category)
    : scored.map((s) => s.item)
  ).slice(0, limit);

  const photofix = STUDIO_APPS.find((a) => a.slug === "photofix");
  const vibeai = STUDIO_APPS.find((a) => a.slug === "vibeai");

  return {
    totalVaultSize: PROMPT_VAULT.length,
    matchedCount: fallbackUsed ? 0 : scored.length,
    fallbackSuggestionsReturned: fallbackUsed,
    filtersApplied: {
      query: query || null,
      category,
      lighting_mood: lightingMood || null,
      limit,
    },
    prompts: finalItems.map((p) => ({
      id: p.id,
      title: p.title,
      mediaType: p.mediaType,
      category: p.category,
      opticalLens: p.lens,
      lightingMood: p.lightingMood,
      tags: p.tags,
      copyReadyPrompt: p.prompt,
      recommendedApp: p.appKey === "photofix" ? photofix.name : vibeai.name,
    })),
    engineeringRule:
      category === "video"
        ? "4-Slot Director Rule: [Shot Scale & Subject] + [Single Primary Action] + [ONE Camera Verb] + [Single Dominant Light]."
        : "Optical Portrait Rule: Pick ONE dominant light source and ONE focal length (35mm/50mm/85mm/100mm) to avoid lighting physics collisions and plastic AI skin.",
    links: {
      interactivePromptVault: STUDIO_INFO.promptVaultUrl,
      interactivePromptBuilder: "https://thewizardapps.com/tools/prompt-builder",
      photofixWeb: photofix.appUrl,
      photofixGooglePlay: photofix.googlePlayUrl,
      vibeaiWeb: vibeai.appUrl,
      vibeaiGooglePlay: vibeai.googlePlayUrl,
    },
  };
}

export function enhanceDirectorPrompt(args = {}) {
  const rawIdea = String(args.idea || "").trim();
  if (!rawIdea) {
    throw new Error("Parameter 'idea' must be a non-empty string.");
  }

  const lower = rawIdea.toLowerCase();
  const mode = args.mode === "image" ? "image" : "video";
  const aspectRatio = ["9:16", "16:9", "4:5", "1:1"].includes(args.aspect_ratio)
    ? args.aspect_ratio
    : "9:16";

  // Deterministic smart inference when optional presets are omitted
  let lensKey = args.lens && LENS_PRESETS[args.lens] ? args.lens : null;
  if (!lensKey) {
    if (/(macro|miniature|watch|jewelry|ring|skin|eye|drop|insect)/.test(lower)) {
      lensKey = "100mm-macro";
    } else if (/(portrait|woman|man|person|model|face|fashion|headshot|bride)/.test(lower)) {
      lensKey = "85mm";
    } else if (/(cyberpunk|neon|alley|scifi|sci-fi|blade|cinema|tokyo|shinjuku)/.test(lower)) {
      lensKey = "anamorphic";
    } else if (/(mountain|cliff|architecture|villa|hypercar|landscape|drone|fjord|alps)/.test(lower)) {
      lensKey = "24mm";
    } else {
      lensKey = "35mm";
    }
  }

  let lightingKey = args.lighting && LIGHTING_PRESETS[args.lighting] ? args.lighting : null;
  if (!lightingKey) {
    if (/(night|midnight|neon|cyberpunk|rain|tokyo|shibuya|club)/.test(lower)) {
      lightingKey = "midnight-neon";
    } else if (/(rooftop|party|flash|paparazzi|afterparty)/.test(lower)) {
      lightingKey = "candid-flash";
    } else if (/(studio|beauty|skincare|editorial|couture)/.test(lower)) {
      lightingKey = "studio-clamshell";
    } else if (/(alps|mountain|snow|dawn|sunrise|glacier)/.test(lower)) {
      lightingKey = "alpenglow";
    } else if (/(cafe|library|indoor|kitchen|coffee|desk)/.test(lower)) {
      lightingKey = "overcast-window";
    } else {
      lightingKey = "golden-hour";
    }
  }

  let motionKey = args.motion && MOTION_VERBS[args.motion] ? args.motion : null;
  if (!motionKey) {
    if (/(car|porsche|bike|drift|run|chase|sprint|highway)/.test(lower)) {
      motionKey = "low-angle-tracking";
    } else if (/(rooftop|statue|fashion|couture|gown)/.test(lower)) {
      motionKey = "dolly-orbit";
    } else if (/(yacht|beach|portrait|breeze|cafe)/.test(lower)) {
      motionKey = "handheld-drift";
    } else {
      motionKey = "gimbal-push-in";
    }
  }

  const cleanedSubject = rawIdea.replace(/[.!?]+$/, "");
  const lensPhrase = LENS_PRESETS[lensKey];
  const lightingPhrase = LIGHTING_PRESETS[lightingKey];
  const motionPhrase = MOTION_VERBS[motionKey];

  const compositionCue =
    aspectRatio === "9:16"
      ? "vertical 9:16 Z-axis foreground-to-background framing keeping the primary subject centered inside the social safe zone"
      : aspectRatio === "16:9"
      ? "widescreen 16:9 theatrical composition with clean rule-of-thirds negative space"
      : `${aspectRatio} editorial frame composition`;

  const actionCue =
    mode === "video"
      ? "natural micro-movement, realistic wind and fabric physics, coherent temporal motion across a 5-second take"
      : "crisp tactile fabric and surface detail, natural micro-contrast with zero synthetic oversmoothing";

  const upgradedPrompt =
    mode === "video"
      ? `${cleanedSubject}, ${actionCue}, captured via ${motionPhrase} on a ${lensPhrase}, ${lightingPhrase}, ${compositionCue}.`
      : `${cleanedSubject}, ${actionCue}, photographed on a ${lensPhrase}, ${lightingPhrase}, ${compositionCue}.`;

  const safeZoneGuidance =
    aspectRatio === "9:16"
      ? {
          targetCanvas: "1080x1920 (9:16 Vertical Reels / TikTok / YouTube Shorts)",
          universalSafeBoxPx: "Keep faces, eyes, and hero text inside X: 90..920, Y: 220..1480",
          dangerZones: [
            "Top 0–220px: Status bar, live badges & platform search chrome",
            "Right 920–1080px (bottom half): Like, comment, share & audio disc stack",
            "Bottom 1480–1920px: Creator handle, 2-line caption & scrolling audio ticker",
          ],
          verifyInBrowserUrl: "https://thewizardapps.com/tools/safe-zone-checker",
        }
      : {
          targetCanvas: `${aspectRatio} Frame`,
          universalSafeBoxPx: "Maintain 8% title/subject margin from outer frame edges",
          verifyInBrowserUrl: "https://thewizardapps.com/tools/safe-zone-checker",
        };

  const photofix = STUDIO_APPS.find((a) => a.slug === "photofix");
  const vibeai = STUDIO_APPS.find((a) => a.slug === "vibeai");

  return {
    originalIdea: rawIdea,
    mode,
    aspectRatio,
    upgradedPrompt,
    directorBreakdown: {
      subjectAndSetting: cleanedSubject,
      primaryPhysicsCue: actionCue,
      selectedLens: { key: lensKey, specification: lensPhrase },
      singleDominantLighting: { key: lightingKey, specification: lightingPhrase },
      cameraMotionVerb: mode === "video" ? { key: motionKey, specification: motionPhrase } : null,
    },
    safeZoneGuidance,
    links: {
      promptBuilderWeb: "https://thewizardapps.com/tools/prompt-builder",
      safeZoneCheckerWeb: "https://thewizardapps.com/tools/safe-zone-checker",
      promptVaultWeb: STUDIO_INFO.promptVaultUrl,
      photofixAndroid: photofix.googlePlayUrl,
      photofixOverview: photofix.appUrl,
      vibeaiAndroid: vibeai.googlePlayUrl,
      vibeaiOverview: vibeai.appUrl,
    },
  };
}

export function getAndroidOledSpecs(args = {}) {
  const query = String(args.device || "").trim().toLowerCase();
  if (!query) {
    throw new Error("Parameter 'device' must be a non-empty string.");
  }

  const rotator = STUDIO_APPS.find((a) => a.slug === "wallpaper-rotator");
  const midnightDump = STUDIO_APPS.find((a) => a.slug === "midnight-dump");

  let matches = [];
  if (query === "all" || query === "list") {
    matches = ANDROID_OLED_DEVICES;
  } else {
    const qTokens = tokenize(query);
    matches = ANDROID_OLED_DEVICES.map((dev) => {
      const hay = `${dev.brand} ${dev.model} ${dev.aliases.join(" ")} ${dev.oemSkin}`.toLowerCase();
      let score = 0;
      if (dev.model.toLowerCase() === query || dev.aliases.includes(query)) score += 20;
      if (hay.includes(query)) score += 10;
      for (const t of qTokens) {
        if (hay.includes(t)) score += 3;
      }
      return { dev, score };
    })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((x) => x.dev);
  }

  const exactMatchFound = matches.length > 0;
  const selectedDevices = (exactMatchFound ? matches : ANDROID_OLED_DEVICES.slice(0, 5)).slice(0, 8);

  return {
    queriedDevice: args.device,
    exactMatchFound,
    matchedDevicesCount: exactMatchFound ? matches.length : 0,
    devices: selectedDevices.map((d) => ({
      brand: d.brand,
      model: d.model,
      nativeResolution: d.resolutionPx,
      widthPx: d.widthPx,
      heightPx: d.heightPx,
      aspectRatio: d.aspectRatio,
      panelType: d.panelType,
      ppi: d.ppi,
      oemSkin: d.oemSkin,
      lockAndHomeSafeZones: d.safeZones,
      recommendedLosslessExport:
        d.widthPx >= 1344 ? "1440x3200 lossless PNG (True #000000 crushed)" : "1080x2400 lossless PNG (True #000000 crushed)",
      workManagerLocalFolderSetup: d.workManagerTip,
    })),
    amoledEngineeringFacts: {
      whyTrueBlackMatters:
        "On LTPO AMOLED/OLED panels, only exact RGB(0, 0, 0) (#000000) turns organic subpixels completely off (zero milliamps). Near-black dark grey JPEG compression blocks like #050507 keep the pixel matrix energized and create faint bedroom glow.",
      zeroBatteryRotationArchitecture:
        "Use Android WorkManager + WallpaperManager (FLAG_SYSTEM / FLAG_LOCK) from offline local folders instead of continuous cloud WallpaperService loops. Static swaps finish in <40ms with ~0% idle battery drain.",
    },
    links: {
      oledTrueBlackCheckerWeb: "https://thewizardapps.com/tools/oled-checker",
      free4kAmoledWallpapersWeb: STUDIO_INFO.wallpapersUrl,
      wallpaperRotatorOverview: rotator.appUrl,
      wallpaperRotatorGooglePlay: rotator.googlePlayUrl,
      midnightDumpZeroGlowNote: midnightDump.appUrl,
      midnightDumpGooglePlay: midnightDump.googlePlayUrl,
    },
  };
}

export function recommendAndroidUtility(args = {}) {
  const useCase = String(args.use_case || "").trim();
  if (!useCase) {
    throw new Error("Parameter 'use_case' must be a non-empty string.");
  }
  const category = ["all", "ai-creative", "utilities", "gaming"].includes(args.category)
    ? args.category
    : "all";
  const preferOffline = Boolean(args.prefer_offline);

  const lower = useCase.toLowerCase();
  const tokens = tokenize(useCase);
  const returnAll = lower === "all" || lower === "catalog" || lower === "list";

  const appPool = STUDIO_APPS.filter((app) => {
    if (category !== "all" && app.categoryKey !== category) return false;
    return true;
  });

  const scoredApps = appPool
    .map((app) => {
      if (returnAll) return { app, score: 10 };
      const hay = `${app.name} ${app.shortName} ${app.categoryLabel} ${app.tagline} ${app.summary} ${app.keywords.join(" ")}`.toLowerCase();
      let score = 0;
      if (hay.includes(lower)) score += 12;
      for (const kw of app.keywords) {
        if (lower.includes(kw)) score += 8;
      }
      for (const t of tokens) {
        if (t.length < 2) continue;
        if (app.shortName.toLowerCase().includes(t)) score += 6;
        if (app.keywords.some((k) => k.includes(t))) score += 4;
        if (hay.includes(t)) score += 2;
      }
      if (preferOffline && app.offlineCapable) score += 3;
      if (preferOffline && !app.offlineCapable && score > 0) score -= 1;
      return { app, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);

  const topApps = (scoredApps.length > 0 ? scoredApps.map((s) => s.app) : appPool).slice(
    0,
    returnAll ? STUDIO_APPS.length : 4
  );

  const matchingWebTools = FREE_WEB_TOOLS.filter((tool) => {
    if (returnAll) return true;
    const hay = `${tool.name} ${tool.summary} ${tool.keywords.join(" ")}`.toLowerCase();
    return (
      tokens.some((t) => t.length >= 2 && hay.includes(t)) ||
      topApps.some((a) => a.slug === tool.companionAppSlug)
    );
  });

  return {
    queriedUseCase: useCase,
    filters: { category, preferOffline },
    totalStudioAppsAvailable: STUDIO_APPS.length,
    recommendedAndroidApps: topApps.map((app) => ({
      slug: app.slug,
      name: app.name,
      shortName: app.shortName,
      packageId: app.packageId,
      category: app.categoryLabel,
      price: app.priceLabel,
      worksOffline: app.offlineCapable,
      privacyArchitecture: app.privacyArchitecture,
      tagline: app.tagline,
      whyItFits: app.summary,
      appPageUrl: app.appUrl,
      googlePlayUrl: app.googlePlayUrl,
      companionWebTools: app.companionWebTools,
    })),
    matchingZeroSignupWebTools: (matchingWebTools.length > 0 ? matchingWebTools : FREE_WEB_TOOLS.slice(0, 2)).map(
      (t) => ({
        name: t.name,
        url: t.url,
        summary: t.summary,
      })
    ),
    fullStudioCatalogSlugs: STUDIO_APPS.map((a) => ({
      shortName: a.shortName,
      packageId: a.packageId,
      url: a.appUrl,
    })),
    studioHub: STUDIO_INFO,
  };
}

export function identifyMysteryFile(args = {}) {
  const extensionOrFilename = String(args.extension_or_filename || "").trim();
  const hexPrefixInput = String(args.hex_prefix || "").trim();
  const cleanName = extensionOrFilename.toLowerCase().replace(/^.*\//, "").replace(/^.*\\/, "");
  const cleanExt = cleanName.startsWith(".") ? cleanName.slice(1) : cleanName.split(".").pop() || cleanName;
  const cleanHex = hexPrefixInput.replace(/[^0-9a-fA-F]/g, "").toUpperCase();

  const smartFileOpener = STUDIO_APPS.find((a) => a.slug === "smart-file-opener");

  const scored = FILE_SIGNATURES.map((sig) => {
    let score = 0;
    const matchReasons = [];

    if (cleanHex.length >= 2 && sig.magicHexPrefixes.length > 0) {
      for (const prefix of sig.magicHexPrefixes) {
        if (prefix.startsWith(cleanHex) || cleanHex.startsWith(prefix)) {
          // Exact format entries beat generic fallback containers (.bin/.dat) when specific magic bytes match
          const specificityBonus = sig.slug === "bin" || sig.slug === "dat" ? 2 : 12 + Math.min(8, prefix.length);
          score += specificityBonus;
          matchReasons.push(`hex prefix match (${prefix})`);
          break;
        }
      }
    }

    if (cleanName) {
      const normalizedLabel = sig.extLabel.replace(/^\./, "").toLowerCase();
      if (cleanName === "winmail.dat" && sig.slug === "winmail-dat") {
        score += 30;
        matchReasons.push("exact filename winmail.dat");
      } else if (sig.slug === cleanExt || normalizedLabel === cleanExt || sig.slug === cleanName) {
        score += 22;
        matchReasons.push(`exact extension ${sig.extLabel}`);
      } else if (
        sig.titleName.toLowerCase().includes(cleanName) ||
        sig.whatIsInside.toLowerCase().includes(cleanName) ||
        sig.summary.toLowerCase().includes(cleanName)
      ) {
        score += 6;
        matchReasons.push("metadata keyword match");
      }
    }

    return { sig, score, matchReasons };
  })
    .filter((item) => (!cleanName && !cleanHex ? true : item.score > 0))
    .sort((a, b) => b.score - a.score)
    .slice(0, !cleanName && !cleanHex ? 5 : 6);

  return {
    queried: {
      extensionOrFilename: extensionOrFilename || null,
      normalizedHexPrefix: cleanHex || null,
    },
    matchCount: scored.length,
    matches: scored.map(({ sig, matchReasons }) => ({
      slug: sig.slug,
      extension: sig.extLabel,
      title: sig.titleName,
      mimeType: sig.mimeType,
      magicHexPrefixes: sig.magicHexPrefixes,
      magicAscii: sig.magicAscii,
      canAndroidOpenNatively: sig.canAndroidOpenNatively,
      summary: sig.summary,
      whatIsInside: sig.whatIsInside,
      guideUrl: sig.guideUrl,
      matchReasons,
    })),
    browserHexInspectorUrl: "https://thewizardapps.com/tools/file-identifier",
    fileDirectoryUrl: STUDIO_INFO.filesDirectoryUrl,
    companionAndroidApp: smartFileOpener
      ? {
          name: smartFileOpener.name,
          packageId: smartFileOpener.packageId,
          appPageUrl: smartFileOpener.appUrl,
          googlePlayUrl: smartFileOpener.googlePlayUrl,
          note: "Inspects 100+ magic-byte headers & opens ZIP/PDF/SQLite/TNEF/text locally on Android with zero uploads.",
        }
      : null,
  };
}

export async function getGamingRadarPulse(args = {}) {
  const focus = ["all", "deals", "dossiers"].includes(args.focus) ? args.focus : "all";
  const gamerHub = STUDIO_APPS.find((a) => a.slug === "gamerhub");
  const sisterUrl = STUDIO_INFO.sisterGamingPublication;
  const pulseUrl = STUDIO_INFO.gamingPulseUrl;

  const permanentHubLinks = {
    home: sisterUrl,
    radarHub: `${sisterUrl}/hub`,
    allTimeLowDeals: `${sisterUrl}/deals/all-time-low`,
    redeemCodes: `${sisterUrl}/codes`,
    serverStatus: `${sisterUrl}/status`,
    squadTimeSyncTool: "https://thewizardapps.com/tools/squad-time",
  };

  let mode = "offline_fallback";
  let updatedAt = null;
  let trendingDossiers = [];
  let topDeals = [];
  let fetchNote = "Live pulse fetched successfully.";

  if (typeof globalThis.fetch === "function") {
    try {
      const response = await globalThis.fetch(pulseUrl, {
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(2200),
      });
      if (!response.ok) {
        fetchNote = `Live pulse returned HTTP ${response.status}; serving permanent hub links.`;
      } else {
        const data = await response.json();
        mode = "live";
        updatedAt = data?.updatedAt || null;
        if (focus === "all" || focus === "dossiers") {
          trendingDossiers = Array.isArray(data?.trendingDossiers) ? data.trendingDossiers.slice(0, 6) : [];
        }
        if (focus === "all" || focus === "deals") {
          topDeals = Array.isArray(data?.topDeals) ? data.topDeals.slice(0, 6) : [];
        }
      }
    } catch (err) {
      fetchNote = `Live feed unavailable (${err instanceof Error ? err.message : "network error"}); serving permanent TheWizardGamer hub links.`;
    }
  } else {
    fetchNote = "globalThis.fetch unavailable in runtime; serving permanent TheWizardGamer hub links.";
  }

  return {
    sourcePublication: sisterUrl,
    pulseEndpoint: pulseUrl,
    focus,
    mode,
    updatedAt,
    fetchNote,
    trendingDossiers,
    topDeals,
    permanentHubLinks,
    companionAndroidApp: gamerHub
      ? {
          name: gamerHub.name,
          packageId: gamerHub.packageId,
          appPageUrl: gamerHub.appUrl,
          googlePlayUrl: gamerHub.googlePlayUrl,
        }
      : null,
  };
}

export async function callToolByName(name, rawArgs) {
  const args = rawArgs && typeof rawArgs === "object" ? rawArgs : {};
  switch (name) {
    case "search_ai_prompts":
      return searchAiPrompts(args);
    case "enhance_director_prompt":
      return enhanceDirectorPrompt(args);
    case "get_android_oled_specs":
      return getAndroidOledSpecs(args);
    case "recommend_android_utility":
      return recommendAndroidUtility(args);
    case "identify_mystery_file":
      return identifyMysteryFile(args);
    case "get_gaming_radar_pulse":
      return await getGamingRadarPulse(args);
    default:
      return null;
  }
}

export async function handleJsonRpcMessage(msg) {
  if (!msg || typeof msg !== "object" || msg.jsonrpc !== "2.0") {
    return {
      jsonrpc: "2.0",
      id: msg && "id" in msg ? msg.id : null,
      error: {
        code: -32600,
        message: "Invalid Request: expected JSON-RPC 2.0 object.",
      },
    };
  }

  // Notifications have no 'id' property and MUST NOT receive a response
  const isNotification = !Object.prototype.hasOwnProperty.call(msg, "id");
  if (isNotification) {
    return null;
  }

  const { id, method, params } = msg;

  try {
    switch (method) {
      case "initialize": {
        const requestedVersion = params?.protocolVersion;
        const negotiatedVersion = SUPPORTED_PROTOCOL_VERSIONS.includes(requestedVersion)
          ? requestedVersion
          : "2024-11-05";
        return {
          jsonrpc: "2.0",
          id,
          result: {
            protocolVersion: negotiatedVersion,
            capabilities: {
              tools: { listChanged: false },
              resources: { subscribe: false, listChanged: false },
              prompts: { listChanged: false },
            },
            serverInfo: SERVER_INFO,
            instructions:
              "Use @thewizardapps/mcp-server to search 54 optical AI portrait & 4-slot video prompts, upgrade raw scene ideas into camera-directed prompts, look up Android AMOLED/OLED safe zones, recommend 18 TheWizard studio apps (16 live Google Play + Elio AI & Boom Blocks!, plus Magic Mob) & 19 browser utilities (including 24 Fire TV / Google TV / Android TV setup guides), identify unknown magic-byte file extensions (105 formats), and fetch live TheWizardGamer radar pulses (29-country deals).",
          },
        };
      }

      case "ping":
        return { jsonrpc: "2.0", id, result: {} };

      case "tools/list":
        return {
          jsonrpc: "2.0",
          id,
          result: {
            tools: TOOLS,
          },
        };

      case "tools/call": {
        const toolName = params?.name;
        if (!toolName || typeof toolName !== "string") {
          return {
            jsonrpc: "2.0",
            id,
            error: {
              code: -32602,
              message: "Invalid params: missing tool 'name'.",
            },
          };
        }
        const toolExists = TOOLS.some((t) => t.name === toolName);
        if (!toolExists) {
          return {
            jsonrpc: "2.0",
            id,
            error: {
              code: -32602,
              message: `Unknown tool '${toolName}'. Available tools: ${TOOLS.map((t) => t.name).join(", ")}`,
            },
          };
        }
        try {
          const payload = await callToolByName(toolName, params?.arguments);
          return {
            jsonrpc: "2.0",
            id,
            result: {
              content: [
                {
                  type: "text",
                  text: JSON.stringify(payload, null, 2),
                },
              ],
              structuredContent: payload,
              isError: false,
            },
          };
        } catch (toolErr) {
          return {
            jsonrpc: "2.0",
            id,
            result: {
              content: [
                {
                  type: "text",
                  text: JSON.stringify(
                    {
                      error: toolErr instanceof Error ? toolErr.message : String(toolErr),
                    },
                    null,
                    2
                  ),
                },
              ],
              isError: true,
            },
          };
        }
      }

      case "resources/list":
        return {
          jsonrpc: "2.0",
          id,
          result: {
            resources: [
              {
                uri: "thewizard://catalog/apps",
                name: "TheWizard 15-App Android Catalog & 19 Browser Tools",
                description: "Complete metadata, Play Store package IDs, and privacy architecture for all 15 live Google Play TheWizard Android apps and 19 free browser tools.",
                mimeType: "application/json",
              },
              {
                uri: "thewizard://vault/prompts",
                name: "TheWizard 54 Optical Portrait & Cinema Video Prompt Vault",
                description: "Tested 35mm/50mm/85mm/100mm portrait prompts and 4-slot video motion prompts.",
                mimeType: "application/json",
              },
            ],
          },
        };

      case "resources/read": {
        const uri = params?.uri;
        if (uri === "thewizard://catalog/apps") {
          return {
            jsonrpc: "2.0",
            id,
            result: {
              contents: [
                {
                  uri,
                  mimeType: "application/json",
                  text: JSON.stringify({ studio: STUDIO_INFO, apps: STUDIO_APPS, webTools: FREE_WEB_TOOLS }, null, 2),
                },
              ],
            },
          };
        }
        if (uri === "thewizard://vault/prompts") {
          return {
            jsonrpc: "2.0",
            id,
            result: {
              contents: [
                {
                  uri,
                  mimeType: "application/json",
                  text: JSON.stringify({ count: PROMPT_VAULT.length, prompts: PROMPT_VAULT }, null, 2),
                },
              ],
            },
          };
        }
        return {
          jsonrpc: "2.0",
          id,
          error: { code: -32602, message: `Unknown resource URI: ${uri}` },
        };
      }

      case "prompts/list":
        return {
          jsonrpc: "2.0",
          id,
          result: {
            prompts: [
              {
                name: "director-shot-upgrade",
                description: "Upgrade a short visual idea into an optical 85mm portrait or 4-slot cinema video prompt.",
                arguments: [
                  { name: "idea", description: "Short scene description", required: true },
                  { name: "mode", description: "'image' or 'video'", required: false },
                ],
              },
            ],
          },
        };

      case "prompts/get": {
        const idea = params?.arguments?.idea || "Golden hour coastal balcony portrait";
        const mode = params?.arguments?.mode === "image" ? "image" : "video";
        const upgraded = enhanceDirectorPrompt({ idea, mode });
        return {
          jsonrpc: "2.0",
          id,
          result: {
            description: `Upgraded ${mode} prompt for: ${idea}`,
            messages: [
              {
                role: "user",
                content: {
                  type: "text",
                  text: upgraded.upgradedPrompt,
                },
              },
            ],
          },
        };
      }

      default:
        return {
          jsonrpc: "2.0",
          id,
          error: {
            code: -32601,
            message: `Method not found: ${method}`,
          },
        };
    }
  } catch (err) {
    return {
      jsonrpc: "2.0",
      id,
      error: {
        code: -32603,
        message: err instanceof Error ? err.message : "Internal JSON-RPC error",
      },
    };
  }
}
