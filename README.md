# My Study Hubs

A mobile-friendly personal learning planner with six self-paced study tracks: **Trading, Ethical Hacking, Quant Research, Python, C++, and Rhino**.

Each track is organized into phases with learning goals, curated resources, progress checkboxes, and completion criteria. The app keeps track of completed items and provides optional progress sync across devices.

## Study tracks

| Track | Approximate duration | Focus |
|---|---:|---|
| Trading | 12 weeks | Market basics, chart reading, paper trading, risk management, and review |
| Ethical Hacking | 12 weeks | Networking, Linux, safe lab setup, web security, machines, and CTFs |
| Quant Research | 26 weeks | Linear algebra, probability, Python simulation, statistics/ML, finance, and projects |
| Python | 24 weeks | Core Python, data structures, OOP, testing, performance, libraries, algorithms, and projects |
| C++ | 26 weeks | Language fundamentals, memory, OOP, STL, modern C++, tooling, concurrency, and algorithms |
| Rhino | 12 weeks | Rhino 3D modelling, architectural drawings, Grasshopper basics, data trees, and a studio project |

Durations are guides, not deadlines. Work at a pace that allows you to understand and practise each topic.

## Features

- **Six learning hubs:** switch between the study tracks using the tabs.
- **Phased learning plans:** each phase includes goals, topics, and links to learning resources.
- **Rhino reference pages:** quick-start guidance, command reference, drawing workflow, Grasshopper guide, exercises, and troubleshooting.
- **Progress tracking:** tick off completed resources and see your completion percentage.
- **Local persistence:** progress is saved in the browser on the current device.
- **Cross-device sync:** optionally sync progress using a private sync phrase and the Netlify Function.
- **Manual backup and restore:** export progress as a code and load it on another device.
- **Responsive interface:** a redesigned workspace layout for phones, tablets, and desktops, with a persistent light/dark theme toggle that follows your device preference by default.
- **Accessible controls:** keyboard-visible focus states, descriptive progress indicators, and reduced-motion support.
- **Safer progress tools:** backup restore asks before replacing current progress; imported progress is checked before it is applied.

## Run locally

This is a static website. No build step or package installation is required to view the study planner.

1. Clone or download this repository.
2. Serve the repository root with a local static web server.
3. Open the served `index.html` in your browser.

For example, if Python is installed, run this from the repository root:

```bash
python -m http.server 8000
```

Then visit <http://localhost:8000>.

> Opening `index.html` directly as a `file://` URL may prevent the browser from loading the hub JSON files. Use a local web server instead.

## Deploy to Netlify

The repository is configured for Netlify:

- Publish directory: repository root (`.`)
- Functions directory: `netlify/functions`
- Progress sync function: `netlify/functions/progress.mjs`

Connect the GitHub repository to Netlify and deploy it. The static study planner can work without sync; cross-device sync requires the Netlify Function and Netlify Blobs to be available in the deployed site.

## How progress is stored

- On-device progress is stored in browser `localStorage`.
- The **Backup code** section lets you export and import progress manually.
- For cross-device sync, enter the same private phrase (at least 8 characters) on each device and select **Connect**.
- The sync function stores progress in Netlify Blobs using a SHA-256 hash of the phrase as the storage key.

Choose a strong, unique phrase and do not reuse a password. The sync mechanism is not end-to-end encryption: do not store sensitive or confidential information in study progress. If sync is unavailable, local progress and manual backup remain available.

## Project structure

```text
.
├── index.html                  # App interface, styling, and client-side logic
├── hubs/
│   ├── hubs.json               # List of study tracks loaded by the app
│   ├── trading.json            # Trading learning plan
│   ├── hacking.json            # Ethical hacking learning plan
│   ├── quant.json              # Quant research learning plan
│   ├── python.json             # Python learning plan
│   ├── cpp.json                # C++ learning plan
│   └── rhino.json              # Rhino and Grasshopper learning plan
├── netlify/
│   └── functions/
│       └── progress.mjs        # Optional cross-device progress sync
├── netlify.toml                # Netlify publish and functions configuration
└── package.json                # Netlify Blobs dependency
```

## Customizing a study plan

Each track is a JSON file inside `hubs/`. The app loads the filenames listed in `hubs/hubs.json`.

A plan contains:
- `id`: unique identifier used for progress tracking and the URL hash.
- `name`: tab label.
- `sub`: short description shown below the tabs.
- `c`: accent colours for light and dark themes.
- `rules` and `note`: optional guidance.
- `W`: ordered phases. Each phase can contain a title (`t`), goal (`g`), topic list (`learn`), resource list (`i`), and completion criterion (`done`).
- `P`: optional reference pages shown as in-app pills, each containing a page title and HTML content.

Each resource in `i` is an array in this format:

```json
[
  "Resource title",
  "Short description",
  "https://example.com"
]
```

Use `"#"` as the URL for a checklist item that does not link to an external resource. Keep IDs unique when adding a new track, and add its JSON filename to `hubs/hubs.json`.

## Important note

The Trading hub is educational material, not investment advice. The Ethical Hacking hub is intended for legal, authorized practice only. Use the provided training labs or systems you own or have explicit permission to test.


## Interface design

The interface uses a restrained neutral surface system, track-specific accent colours, consistent spacing, responsive phase cards, and clearer progress hierarchy. Some visual principles are adapted from [Unslop by Damir Sokolovsky](https://github.com/heydamir/unslop) (CC BY 4.0); the source credit is retained in `index.html`.
