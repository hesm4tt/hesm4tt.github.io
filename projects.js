// The list of projects on the showcase.
// To add an app: copy one block, change its fields, and save. Order here is the order on the page.
//   id         short unique name, letters and dashes (used for links like #framewise)
//   name       shown as the title
//   tagline    one or two sentences
//   platforms  e.g. ["iOS"], ["macOS", "Windows"]; these become the filters
//   stack      main language or tech
//   icon       path to a square image in assets/icons, or "" to show initials
//   color      brand color, used for tints and the initials tile
//   site       live link, or "" if none
//   repo       GitHub link
//   links      extra buttons: [{ "label": "...", "url": "https://..." }]
//   status     optional tag such as "Experimental" or "Archived"
//   featured   true to give it a bigger spot
window.PROJECTS = [
  {
    "id": "framewise",
    "name": "Framewise",
    "tagline": "An on-device camera guide that finds your subject, steers you to the frame and eases to the ideal zoom before the shot.",
    "platforms": [
      "iOS"
    ],
    "stack": "Swift",
    "icon": "assets/icons/framewise.png",
    "color": "#ff8b58",
    "site": "https://hesm4tt.github.io/framewise-ipa/",
    "repo": "https://github.com/hesm4tt/framewise-ipa",
    "links": [
      {
        "label": "Latest IPA",
        "url": "https://github.com/hesm4tt/framewise-ipa/releases/latest/download/Framewise.ipa"
      }
    ],
    "featured": true
  },
  {
    "id": "canonvert",
    "name": "Canonvert",
    "tagline": "Pocket-camera looks for iPhone photos: edit on device, save your own presets and export at full resolution.",
    "platforms": [
      "iOS"
    ],
    "stack": "Swift",
    "icon": "assets/icons/canonvert.png",
    "color": "#e2584a",
    "site": "https://hesm4tt.github.io/Canonvert/",
    "repo": "https://github.com/hesm4tt/Canonvert",
    "links": [
      {
        "label": "Latest IPA",
        "url": "https://github.com/hesm4tt/Canonvert/releases/latest/download/Canonvert.ipa"
      },
      {
        "label": "SideStore source",
        "url": "https://github.com/hesm4tt/Canonvert/releases/latest/download/canonvert.json"
      }
    ],
    "featured": true
  },
  {
    "id": "swipewipe",
    "name": "Swipewipe Cleanup",
    "tagline": "Swipe through your camera roll month by month. Nothing is deleted until you review the queue and confirm.",
    "platforms": [
      "iOS"
    ],
    "stack": "SwiftUI",
    "icon": "assets/icons/swipewipe.png",
    "color": "#9a84ed",
    "site": "https://hesm4tt.github.io/swipewipe-cleanup/",
    "repo": "https://github.com/hesm4tt/swipewipe-cleanup",
    "links": [
      {
        "label": "Latest IPA",
        "url": "https://github.com/hesm4tt/swipewipe-cleanup/releases/latest/download/SwipewipeCleanup.ipa"
      }
    ],
    "featured": true
  },
  {
    "id": "luma",
    "name": "Luma",
    "tagline": "Import .tendies wallpaper packs and apply them from a focused, glassy iPhone app with a full activity log.",
    "platforms": [
      "iOS"
    ],
    "stack": "Swift",
    "icon": "assets/icons/luma.png",
    "color": "#7cc4f2",
    "status": "Experimental",
    "site": "",
    "repo": "https://github.com/hesm4tt/Luma-Wallpapers",
    "links": [
      {
        "label": "Releases",
        "url": "https://github.com/hesm4tt/Luma-Wallpapers/releases"
      },
      {
        "label": "SideStore source",
        "url": "https://raw.githubusercontent.com/hesm4tt/Luma-Wallpapers/main/source.json"
      }
    ],
    "featured": false
  },
  {
    "id": "musicalscraper",
    "name": "Musical Scraper",
    "tagline": "A desktop app and CLI that saves a TikTok profile's public videos oldest first, named by caption, with original upload dates.",
    "platforms": [
      "macOS",
      "Windows"
    ],
    "stack": "Python",
    "icon": "assets/icons/musicalscraper.png",
    "color": "#ee4938",
    "site": "https://hesm4tt.github.io/MusicalScraper/",
    "repo": "https://github.com/hesm4tt/MusicalScraper",
    "links": [
      {
        "label": "macOS",
        "url": "https://github.com/hesm4tt/MusicalScraper/releases/latest/download/MusicalScraper-macOS.zip"
      },
      {
        "label": "Windows",
        "url": "https://github.com/hesm4tt/MusicalScraper/releases/latest/download/MusicalScraper-Windows.zip"
      }
    ],
    "featured": false
  },
  {
    "id": "tikutils",
    "name": "TikUtils Studio",
    "tagline": "A glassy desktop workspace for TikUtils: patch videos before upload, inspect a public TikTok video's details and download its available streams.",
    "platforms": [
      "Windows",
      "macOS"
    ],
    "stack": "Python · Qt",
    "icon": "",
    "color": "#ff4b70",
    "status": "Experimental",
    "site": "https://hesm4tt.github.io/tikutils-studio/",
    "repo": "https://github.com/hesm4tt/tikutils-studio",
    "links": [
      {
        "label": "Windows",
        "url": "https://github.com/hesm4tt/tikutils-studio/releases/download/v0.1.0/TikUtils-Studio.exe"
      },
      {
        "label": "macOS",
        "url": "https://github.com/hesm4tt/tikutils-studio/releases/download/v0.1.0/TikUtils-Studio-macOS-fixed.zip"
      }
    ],
    "featured": false
  },
  {
    "id": "romacshade",
    "name": "RoMacShade",
    "tagline": "ReShade-style post-processing for Roblox on macOS and iOS, with presets, effect packs and install guides.",
    "platforms": [
      "macOS",
      "iOS",
      "Roblox"
    ],
    "stack": "HLSL · Metal",
    "icon": "assets/icons/romacshade.png",
    "color": "#54dcc2",
    "site": "https://hesm4tt.github.io/RoMacShade/",
    "repo": "https://github.com/hesm4tt/RoMacShade",
    "links": [
      {
        "label": "Effect library",
        "url": "https://github.com/hesm4tt/RoMacShade-Effects"
      }
    ],
    "featured": true
  },
  {
    "id": "auradance",
    "name": "Aura Dance LIVE",
    "tagline": "Viewers type their Roblox username in your TikTok LIVE chat and their avatar steps onto your stage and dances.",
    "platforms": [
      "Roblox"
    ],
    "stack": "Luau · TikTok LIVE",
    "icon": "",
    "color": "#ffd678",
    "site": "https://hesm4tt.github.io/aura-dance-live-site/",
    "repo": "https://github.com/hesm4tt/aura-dance-live-site",
    "links": [],
    "featured": false
  },
  {
    "id": "cubs",
    "name": "iOS on Pixel",
    "tagline": "An experimental iOS 16.5 port for the Pixel 11 that runs Apple's XNU kernel beside a live Android, boots to the home screen and runs apps.",
    "platforms": [
      "Research"
    ],
    "stack": "C · XNU",
    "icon": "",
    "color": "#8f9aa8",
    "status": "Research prototype",
    "site": "",
    "repo": "https://github.com/hesm4tt/ios-cubs",
    "links": [],
    "featured": false
  }
];
