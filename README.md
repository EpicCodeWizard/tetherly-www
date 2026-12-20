# tetherly-www

The website for [Tetherly](https://github.com/EpicCodeWizard/tetherly), a Microsoft Phone Link alternative for iPhone, built with Rust and Tauri. The iPhone app is in [tetherly-ios](https://github.com/EpicCodeWizard/tetherly-ios) and is installed by the Windows app (TestFlight coming soon).

![The Tetherly homepage hero: the app's main window next to an iPhone, with feature cards and the cable, Bluetooth and Wi-Fi link chips](public/og-image.png)

It's a React 18 and Vite site with Tailwind CSS and daisyUI. The homepage is prerendered at build time. The hero has a working copy of Tetherly's main window: turn links on and off, open the Screen, Phone and Photos windows, and send a message, a call or a copy from the iPhone.

## Quick start

You need Node.js 20 or newer and pnpm 10.

```bash
pnpm install
pnpm build
pnpm preview
```

`pnpm preview` serves the production build:

```text
  ➜  Local:   http://localhost:4173/
```

## Commands

| Command | What it does |
| --- | --- |
| `pnpm dev` | Copies the fonts into place and starts the Vite dev server. |
| `pnpm build` | Copies the Roboto fonts from their npm packages into `public/fonts/`, type-checks, builds to `dist/`, then prerenders the homepage into `dist/index.html`. |
| `pnpm preview` | Serves the production build from `dist/`. |
| `pnpm lint` | Runs ESLint. Fails on any warning. |

## Deploy

Every push to `main` builds the site and deploys `dist/` to Github Pages with `.github/workflows/workflow.yml`. Pull requests build without deploying. The site is served at [tetherly.tools](https://tetherly.tools).

## Contributing

Open an issue or a pull request. Run `pnpm lint` and `pnpm build` before you push.

## License

GNU Affero General Public License v3.0. See [LICENSE](LICENSE).
