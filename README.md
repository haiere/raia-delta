<div align="center">

# Raia Delta

**A lightweight, privacy-first text diff checker that runs in your browser.**

Compare text, code, and files. No account, no backend server, no text storage.

<br />

<a href="https://hajir.is-a.dev/raia-delta/">
  <img src="https://i.postimg.cc/8PJ0bhb1/H-haiere.webp" alt="Raia Delta logo" width="96" />
</a>

<br /><br />

<a href="https://hajir.is-a.dev/raia-delta/">
  <img src="https://img.shields.io/badge/Live_Demo-hajir.is--a.dev%2Fraia--delta-3B82F6?style=for-the-badge&logo=cloudflare&logoColor=white" alt="Live demo of Raia Delta" />
</a>
<a href="https://buymeacoffee.com/hajirstudio">
  <img src="https://img.shields.io/badge/Support_the_Project-FFDD00?style=for-the-badge&logo=buymeacoffee&logoColor=black" alt="Support Raia Delta on Buy Me a Coffee" />
</a>

<br /><br />

<img src="https://img.shields.io/badge/Version-1.2.6-brightgreen?style=flat-square" alt="Version 1.2.6" />
<img src="https://img.shields.io/badge/Status-Active-success?style=flat-square" alt="Project status: active" />
<img src="https://img.shields.io/badge/License-All_Rights_Reserved-lightgrey?style=flat-square" alt="License: all rights reserved" />

<br />

<img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML5" />
<img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white" alt="CSS3" />
<img src="https://img.shields.io/badge/JavaScript-Client_Side-F7DF1E?style=flat-square&logo=javascript&logoColor=black" alt="Client-side JavaScript" />
<img src="https://img.shields.io/badge/GSAP-Animation-88CE02?style=flat-square" alt="GSAP animation" />
<img src="https://img.shields.io/badge/Privacy_First-Local_Processing-8B5CF6?style=flat-square" alt="Privacy-first local processing" />
<img src="https://img.shields.io/badge/No_Build_Step-4B0082?style=flat-square" alt="No build step" />

</div>

---

## Features

| Feature | Description |
|---|---|
| **Line diff** | Compare text line by line. Good for code and structured documents. |
| **Word diff** | Find changes inside a line or sentence. |
| **Split view** | Show the original and changed text side by side. |
| **Unified view** | Show all changes in one flow. |
| **Local processing** | The comparison runs in your browser. |
| **File upload** | Load supported text files from your device. |
| **Live preview** | Update the result while you type. |
| **Ignore Case** | Ignore uppercase and lowercase differences. |
| **Ignore Whitespace** | Ignore differences caused by spacing. |
| **Copy and export** | Copy the diff as plain text or download it as a `.diff` file. |
| **Bilingual interface** | Switch between Bahasa Indonesia and English. |
| **Responsive layout** | Works on desktop, tablet, and mobile screens. |
| **Keyboard access** | Use the main controls with a keyboard. Focus states are visible. |
| **Motion** | Light reveal animations with GSAP. Turned off when reduced motion is on. |
| **Keyboard shortcuts** | Press Ctrl + Enter or Cmd + Enter to compare. |
| **Cookie preference** | Stores your consent choice in local storage. |

---

## Demo

Try it live at **[hajir.is-a.dev/raia-delta](https://hajir.is-a.dev/raia-delta/)**.

<!-- TODO: add a screenshot here, e.g. docs/screenshot.png -->

---

## Installation

### Hosted version

Open **[hajir.is-a.dev/raia-delta](https://hajir.is-a.dev/raia-delta/)** in your browser.

### Run locally

1. Clone the repository:

   ```bash
   git clone https://github.com/haiere/raia-delta.git
   cd raia-delta
   ```

2. Keep these four files in the same folder: `index.html`, `style.css`, `script.js`, and `i18n.js`.

3. Open `index.html` in a modern browser.

No build tools, package manager, or server are needed. An internet connection is needed on the first load for fonts, the diff library, and GSAP. After the browser caches them, the app may work offline.

### Requirements

- A modern browser: Chrome, Firefox, Safari, or Microsoft Edge
- JavaScript enabled

---

## How to Use

1. Paste the original text into **Original Text**.
2. Paste the changed text into **Changed Text**.
3. Wait for the live result, or click **Compare**.
4. Choose **Line** or **Word** mode.
5. Choose **Split** or **Unified** view.
6. Turn on **Ignore Case** or **Ignore Whitespace** if you need them.
7. Copy or export the result.

### Toolbar

| Control | What it does |
|---|---|
| **Compare** | Run the comparison now |
| **Swap** | Exchange the two texts |
| **Clear** | Clear both panes and the result |
| **Line / Word** | Choose the comparison unit |
| **Split / Unified** | Choose the result layout |
| **Ignore Case / Ignore Whitespace** | Relax how differences are counted |

### File upload

Supported extensions: `.txt`, `.md`, `.json`, `.csv`, `.js`, `.ts`, `.html`, `.css`, and `.py`. Files are read in the browser and are not uploaded. For other file types, copy and paste the content.

### Diff markers

| Marker | Meaning |
|---|---|
| `−` | Removed |
| `+` | Added |
| (none) | Unchanged |

### Language

The interface follows your browser language by default. Click the language button in the header or the mobile menu to switch. Your choice is saved in local storage under `raia-delta-lang`.

### Keyboard shortcuts

| Action | Shortcut |
|---|---|
| Compare (Windows and Linux) | Ctrl + Enter |
| Compare (macOS) | Cmd + Enter |
| Close the mobile menu | Escape |
| Focus the original pane | Click **Start Typing** |

### Troubleshooting

- **The diff library failed to load.** Check your connection and confirm that `https://cdn.jsdelivr.net/npm/diff@5.2.0/dist/diff.min.js` is reachable. If a CDN is blocked on your network, host the library yourself.
- **My file does not load.** Check that the extension is supported. For other files, paste the content.
- **The diff does not update.** Make sure at least one pane has text. Click **Compare** or refresh the page. Check the browser console for errors.
- **Split view is crowded on mobile.** Switch to **Unified** view.
- **Animations do not appear.** Motion is off when your system asks for reduced motion. Check your accessibility settings.

---

## Project Structure

```text
raia-delta/
├── index.html    # Markup, SEO metadata, and structured data
├── style.css     # Design tokens, layout, and responsive styles
├── script.js     # Diff logic, controls, upload, export, and motion
├── i18n.js       # Translations (Bahasa Indonesia and English)
├── LICENSE       # License terms
└── README.md     # Project documentation
```

---

## Contributing

Bug reports, ideas, and pull requests are welcome.

1. Open an issue. Include your browser, your operating system, and the steps to reproduce the problem.
2. For a code change, fork the repository and create a feature branch.
3. Test the change in more than one browser and at mobile, tablet, and desktop widths.
4. Open a pull request with a clear description.

```bash
git checkout -b feature/improved-diff-output
git add .
git commit -m "Improve diff output"
git push origin feature/improved-diff-output
```

---

## License

Copyright © 2026 Haiere. All rights reserved.

Raia Delta is provided for personal and internal use. Redistribution, resale, modification, or commercial use is not permitted without written permission from the author. See [LICENSE](LICENSE) for the full terms.

---

## Credits

- [jsDiff](https://github.com/kpdecker/jsdiff) 5.2.0, the comparison engine
- [GSAP](https://gsap.com/) 3.12.5 with ScrollTrigger, for motion
- Fonts: Sora, Inter, and JetBrains Mono, from Google Fonts
- Developed and maintained by Haiere & Hajir Studio

**Links**

- Website: [hajir.is-a.dev/raia-delta](https://hajir.is-a.dev/raia-delta/)
- Repository: [github.com/haiere/raia-delta](https://github.com/haiere/raia-delta)

---

<div align="center">

**Raia Delta** · Where every change becomes clear

<br />

<a href="https://hajir.is-a.dev/raia-delta/">
  <img src="https://img.shields.io/badge/Visit_Raia_Delta-3B82F6?style=for-the-badge&logo=cloudflare&logoColor=white" alt="Visit Raia Delta" />
</a>

<br /><br />

©2026 Muhaajir Made With Love

[Privacy](https://hajir.is-a.dev/raia-footer/privacy) · [Terms](https://hajir.is-a.dev/raia-footer/terms) · [Connect](https://hajir.is-a.dev/connect) · [Donate](https://hajir.is-a.dev/support)

</div>
