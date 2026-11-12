<div align="center">

# Raia Delta

**A lightweight, privacy-first text diff checker**

Compare text, code, and files directly in your browser. No account is required, and comparisons run locally without a backend server.

<br />

<a href="https://raia-delta.haiere.workers.dev/">
  <img src="https://i.postimg.cc/8PJ0bhb1/H-haiere.webp" alt="Raia Delta logo" width="96" />
</a>

<br />

<a href="https://raia-delta.haiere.workers.dev/">
  <img src="https://img.shields.io/badge/Live_Demo-raia--delta.haiere.workers.dev-3B82F6?style=for-the-badge&logo=cloudflare&logoColor=white" alt="Live demo of Raia Delta" />
</a>
<a href="https://buymeacoffee.com/hajirstudio">
  <img src="https://img.shields.io/badge/Support_the_Project-FFDD00?style=for-the-badge&logo=buymeacoffee&logoColor=black" alt="Support Raia Delta on Buy Me a Coffee" />
</a>

<br />

<img src="https://img.shields.io/badge/Version-1.2.5-brightgreen?style=flat-square" alt="Version 1.2.5" />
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

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Usage](#usage)
- [Keyboard Shortcuts](#keyboard-shortcuts)
- [Project Structure](#project-structure)
- [Supported Platforms](#supported-platforms)
- [Security and Privacy](#security-and-privacy)
- [Performance Notes](#performance-notes)
- [Troubleshooting](#troubleshooting)
- [Roadmap](#roadmap)
- [Development](#development)
- [Contributing](#contributing)
- [License](#license)
- [Author](#author)
- [Support](#support)

---

## Overview

Raia Delta is a free, client-side text comparison tool. It finds the differences between two versions of text, code, or documents.

It supports:

- Line-by-line and word-level comparison
- Split and unified result views
- File upload from your device
- Live comparison while you type
- Copying and exporting the diff
- An interface in Bahasa Indonesia and English

> [!IMPORTANT]
> Comparisons run locally in the browser. Text is not intended to be sent to a backend server for processing.

**Designed for:**

- Developers comparing source code
- Writers reviewing document revisions
- Students checking changes between assignments
- Researchers comparing notes and references
- Anyone who needs a fast, simple comparison tool

---

## Features

| Feature | Description |
|---|---|
| **Line diff** | Compare text line by line, suited to code and structured documents |
| **Word diff** | Detect changes inside individual lines or sentences |
| **Split view** | Show the original and changed text side by side |
| **Unified view** | Show all changes in one continuous flow |
| **Local processing** | Run the comparison directly in the browser |
| **File upload** | Load supported text files from your device |
| **Live preview** | Update the result automatically while you type |
| **Ignore Case** | Ignore uppercase and lowercase differences |
| **Ignore Whitespace** | Ignore differences caused by spacing |
| **Copy diff** | Copy the result as plain text |
| **Export diff** | Download the result as a `.diff` file |
| **Bilingual interface** | Switch between Bahasa Indonesia and English |
| **Responsive layout** | Adapts to desktop, tablet, and mobile screens |
| **Keyboard access** | Use the main controls with a keyboard, with a skip link and visible focus states |
| **Motion** | Subtle reveal animations with GSAP, disabled when reduced motion is requested |
| **Keyboard shortcuts** | Run the comparison quickly with Ctrl + Enter or Cmd + Enter |
| **Cookie preference** | Store the consent choice locally |

---

## Tech Stack

- HTML5, CSS3, and vanilla JavaScript
- [jsDiff](https://github.com/kpdecker/jsdiff) 5.2.0 for the comparison engine, loaded from jsDelivr
- [GSAP](https://gsap.com/) 3.12.5 with ScrollTrigger for motion, loaded from cdnjs
- Google Fonts: Plus Jakarta Sans, Inter, and JetBrains Mono
- Inline SVG icons

---

## Getting Started

### Prerequisites

| Requirement | Details |
|---|---|
| **Browser** | A modern browser: Chrome, Firefox, Safari, or Microsoft Edge |
| **JavaScript** | Enabled |
| **Connection** | Needed during the first page load for fonts, the diff library, and GSAP |
| **Build tools** | None. No runtime, package manager, or server is required |

> [!NOTE]
> After the browser caches the required resources, the application may keep working offline, depending on browser cache behavior.

### Installation

**Hosted version**

Open the official site: **[raia-delta.haiere.workers.dev](https://raia-delta.haiere.workers.dev/)**

**Run locally**

Clone the repository:

```bash
git clone https://github.com/haiere/raia-delta.git
cd raia-delta
```

Make sure these four files are in the same directory:

```text
index.html
style.css
script.js
i18n.js
```

Then open `index.html` in a modern browser:

```bash
# macOS
open index.html

# Windows (Command Prompt)
start index.html

# Linux
xdg-open index.html
```

### Environment Variables

This project does not use environment variables and does not require any secrets.

### Running Locally

No development server is needed. Opening `index.html` in a browser is enough.

### Build

No build step is required. To deploy, upload the four files to any static hosting service.

---

## Usage

### Quick Start

1. Open Raia Delta.
2. Paste the original text into the **Original Text** pane.
3. Paste the changed text into the **Changed Text** pane.
4. Wait for the live comparison, or click **Compare**.
5. Choose **Line** or **Word** mode.
6. Choose **Split** or **Unified** view.
7. Turn on **Ignore Case** or **Ignore Whitespace** if needed.
8. Copy or export the result.

### Input Panes

| Pane | Purpose |
|---|---|
| **Original Text** | The base or previous version |
| **Changed Text** | The new or modified version |

Each pane includes a live character counter, an Upload button, a Clear button, and automatic comparison while you type.

### File Upload

Supported extensions: `.txt`, `.md`, `.json`, `.csv`, `.js`, `.ts`, `.html`, `.css`, and `.py`.

1. Click **Upload** in the pane you want to fill.
2. Select a supported file.
3. Wait for the content to appear in the pane.
4. Compare it with the content in the other pane.

Files are read locally by the browser. For unsupported files, copy and paste the content manually.

### Toolbar Controls

| Control | Description |
|---|---|
| **Compare** | Run the comparison manually |
| **Swap** | Exchange the original and changed text |
| **Clear** | Clear both panes and reset the result |
| **Line** | Compare line by line |
| **Word** | Compare word by word |
| **Split** | Show the original and changed text separately |
| **Unified** | Show all changes in a single flow |
| **Ignore Case** | Treat uppercase and lowercase letters as equal |
| **Ignore Whitespace** | Ignore differences caused by whitespace |

### Language

The interface is available in Bahasa Indonesia and English. By default, it follows your browser language. Click the language button in the header, or in the mobile menu, to switch. Your choice is saved in local storage under the key `raia-delta-lang`.

### Diff Output

| Marker | Meaning |
|---|---|
| `−` | Removed content |
| `+` | Added content |
| (none) | Unchanged content |

The result header also shows the number of removed, added, and unchanged items.

> [!TIP]
> On larger screens, split view shows both sides next to each other. On smaller screens, the layout adapts for mobile use.

### Export Options

| Action | Description |
|---|---|
| **Copy** | Copy the plain-text diff to the clipboard |
| **Export** | Download the result as `raia-delta-diff.diff` |

The exported file uses conventional diff markers:

```text
- Removed content
+ Added content
  Unchanged content
```

---

## Keyboard Shortcuts

| Action | Shortcut |
|---|---|
| Compare | Ctrl + Enter (Windows and Linux) |
| Compare | Cmd + Enter (macOS) |
| Close the mobile menu | Escape |
| Focus the original pane | Click **Start Typing** |

---

## Project Structure

```text
raia-delta/
├── index.html      # Markup, SEO metadata, and structured data
├── style.css       # Layout, colors, typography, and responsive styles
├── script.js       # Diff logic, controls, upload, export, and motion
├── i18n.js         # Translations (Bahasa Indonesia and English)
└── README.md       # Project documentation
```

---

## Supported Platforms

| Platform | Status |
|---|---|
| Chrome | Supported |
| Firefox | Supported |
| Safari | Supported |
| Microsoft Edge | Supported |
| Desktop, tablet, and mobile layouts | Responsive |
| Offline use | Depends on browser cache after the first load |

---

## Security and Privacy

Raia Delta is designed with a privacy-first approach.

**What stays local**

- Text comparison runs in the browser.
- Text is not intended to be sent to a comparison server.
- Uploaded files are read by the browser.
- The cookie consent choice and the selected language are stored in local storage.
- No account or registration is required.

**What is not collected**

- No authentication data
- No text database
- No analytics script in the application code
- No user profiling or telemetry

**External resources**

The application may load these resources:

- Google Fonts
- The jsDiff library from jsDelivr
- The GSAP library from cdnjs
- The Buy Me a Coffee page, only when you open it

---

## Performance Notes

- Live comparison uses a short debounce delay to avoid unnecessary work while typing.
- DOM updates are kept to a minimum to keep the interface responsive.
- Very large files may take longer to process.
- Word-level comparison requires more processing than line-level comparison.
- Split view scroll synchronization works on screens wider than 820 px.
- Unified view may be easier to read for long content on mobile devices.

---

## Troubleshooting

<details>
<summary><b>The diff library failed to load</b></summary>

<br />

Check your internet connection and confirm that this URL is reachable:

```text
https://cdn.jsdelivr.net/npm/diff@5.2.0/dist/diff.min.js
```

If the CDN is blocked, consider downloading the library and hosting it yourself.

</details>

<details>
<summary><b>My file does not load</b></summary>

<br />

Confirm that the file uses a supported extension: `.txt`, `.md`, `.json`, `.csv`, `.js`, `.ts`, `.html`, `.css`, or `.py`. For other files, copy and paste the content manually.

</details>

<details>
<summary><b>The diff does not update</b></summary>

<br />

1. Confirm that at least one pane contains text.
2. Click **Compare**, or press Ctrl + Enter or Cmd + Enter.
3. Refresh the page.
4. Check the browser developer console for errors.

</details>

<details>
<summary><b>The character count looks higher than expected</b></summary>

<br />

The counter includes letters, numbers, symbols, spaces, tabs, and line breaks. This is intentional.

</details>

<details>
<summary><b>Split view looks crowded on mobile</b></summary>

<br />

Use **Unified** view for a more compact layout on small screens.

</details>

<details>
<summary><b>Animations do not appear</b></summary>

<br />

Motion is turned off when your system requests reduced motion. Check your accessibility settings. If the page is not animating and reduced motion is off, confirm that the GSAP library loaded from cdnjs.

</details>

---

## Roadmap

Potential future improvements:

- Syntax highlighting for common programming languages
- Patience diff algorithm
- Histogram diff algorithm
- Dark and light theme switcher
- Inline word highlights in line mode
- Collapsible unchanged sections
- Drag-and-drop file upload
- Better performance for large files
- Custom export formats
- Additional accessibility controls
- Optional local history
- Installable Progressive Web App support

---

## Development

Raia Delta uses a simple static structure.

1. Open the project folder in a code editor.
2. Edit `index.html`, `style.css`, `script.js`, or `i18n.js`.
3. Open or refresh `index.html`.
4. Test in more than one browser.
5. Check desktop, tablet, and mobile layouts.
6. Verify comparison, upload, copy, export, and language switching.

> [!NOTE]
> No transpiler, bundler, package manager, or build command is required.

**Testing checklist**

- [ ] Line and word comparison work
- [ ] Split and unified views display correctly
- [ ] Ignore Case and Ignore Whitespace work
- [ ] File upload works for supported formats
- [ ] Clear, Swap, Copy, and Export work
- [ ] Keyboard shortcuts work
- [ ] Mobile navigation opens and closes correctly
- [ ] Language switch updates all visible text
- [ ] Cookie and language preferences persist after reload
- [ ] The layout stays usable on mobile screens

---

## Contributing

Contributions, bug reports, and suggestions are welcome.

<details>
<summary><b>Report a bug</b></summary>

<br />

1. Open an issue.
2. Describe the problem clearly.
3. Include your browser and operating system.
4. List the steps to reproduce the problem.
5. Add screenshots or console errors when they help.

</details>

<details>
<summary><b>Submit a change</b></summary>

<br />

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Test the feature locally.
5. Commit your changes.
6. Open a pull request with a clear description.

```bash
git checkout -b feature/improved-diff-output
git add .
git commit -m "Improve diff output"
git push origin feature/improved-diff-output
```

</details>

---

## License

Copyright © 2026 Haiere. All rights reserved.

Raia Delta is provided for personal and internal use. Redistribution, resale, modification, or commercial use is not permitted without prior written permission from the author.

---

## Author

Developed and maintained by Haiere & Hajir Studio.

<a href="https://raia-delta.haiere.workers.dev/">
  <img src="https://img.shields.io/badge/Website-raia--delta.haiere.workers.dev-3B82F6?style=flat-square&logo=cloudflare&logoColor=white" alt="Website" />
</a>
<a href="https://github.com/haiere/raia-delta">
  <img src="https://img.shields.io/badge/Repository-github.com%2Fhaiere%2Fraia--delta-181717?style=flat-square&logo=github&logoColor=white" alt="Repository" />
</a>

---

## Support

If Raia Delta is useful to you, consider supporting its continued development. Support helps cover hosting, domain costs, bug fixes, accessibility work, and long-term maintenance.

<a href="https://buymeacoffee.com/hajirstudio">
  <img src="https://img.shields.io/badge/Buy_Me_a_Coffee-FFDD00?style=for-the-badge&logo=buymeacoffee&logoColor=black" alt="Buy Me a Coffee" />
</a>

---

<div align="center">

Raia Delta · Where every change becomes clear

<br />

<a href="https://raia-delta.haiere.workers.dev/">
  <img src="https://img.shields.io/badge/Visit_Raia_Delta-3B82F6?style=for-the-badge&logo=cloudflare&logoColor=white" alt="Visit Raia Delta" />
</a>

<br />
<br />

<sub>Copyright © 2026 Haiere. All rights reserved.</sub>

</div>