<div align="center">
  <img src="assets/icon-192.png" width="100" alt="Darahim logo">
  <h1>Darahim | دراهم</h1>
  <p><strong>Your personal money manager.</strong></p>
  <p>A simple, privacy-first personal finance app designed for Arabic-speaking users.</p>
  <img src="https://img.shields.io/badge/version-3.6.3-065F46?style=flat-square" alt="Version 3.6.3">
  <img src="https://img.shields.io/badge/PWA-ready-34A57A?style=flat-square" alt="PWA ready">
  <img src="https://img.shields.io/badge/storage-IndexedDB-065F46?style=flat-square" alt="IndexedDB">
  <img src="https://img.shields.io/badge/backend-not_required-64748B?style=flat-square" alt="No backend required">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-065F46?style=flat-square" alt="MIT license"></a>
</div>

## Overview

Darahim brings everyday expenses, income, wallets, savings, and financial planning together in one easy-to-use application. It helps users understand their spending habits, manage commitments, and make sense of their finances without complicated accounting tools.

Built as a Progressive Web App (PWA), Darahim requires no account, subscription, backend server, or API key. Financial records are stored locally on the user's device.

## Features

| Feature | Description |
| :--- | :--- |
| Dashboard | Available balance, recent transactions, and three customizable spending shortcuts. |
| Transactions | Record, edit, categorize, and filter income and expenses. |
| Wallets | Independent balances, wallet transfers, savings wallets, and balance reconciliation. |
| Income | Multiple recurring income sources, linked wallets, and receipt confirmation. |
| Financial planning | Category budgets, savings goals, lending and borrowing, and monthly commitments. |
| Insights | Interactive charts, spending breakdowns, and balance forecasts. |
| Smart Summary | Local analysis of spending patterns, recurring expenses, and financial changes. |
| Report Studio | Shareable Spotlight PNG cards, detailed A4 print-to-PDF reports, and CSV exports. |
| Customization | Light and dark themes, text size, numeral preferences, animation controls, and custom categories. |
| Data management | JSON backup and restore, with an optional 60-day demo experience. |

## Try the App

New users can select the demo option at the bottom of the welcome screen to explore Darahim with 60 days of generated sample financial data. The demo dates are based on the device's current date.

To leave demo mode, select the end-demo option on the dashboard. Avoid recording real financial information while using the demo, as ending the session removes the demo data.

A static sample backup is also available at [`assets/demo-60days.json`](assets/demo-60days.json), dated December 5, 2026. Importing a backup replaces the current records, so export your existing data first.

## Getting Started

No npm installation or build step is required.

1. Download or clone this repository.
2. Open a terminal in the directory containing `index.html`.
3. Start a local HTTP server:

```bash
python -m http.server 8000
```

4. Open [http://localhost:8000](http://localhost:8000) in your browser.

## Deploy to GitHub Pages

1. Upload the project files to your GitHub repository, keeping `index.html` at the repository root.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose `main` and `/ (root)`, then click **Save**.
5. Open the published GitHub Pages URL.

On supported devices and browsers, use **Install app** or **Add to Home Screen** to install Darahim as a PWA.

## Privacy & Data Storage

Darahim is designed around local storage rather than cloud accounts.

- Financial records are stored in IndexedDB and are not uploaded to GitHub or a cloud database.
- The Smart Summary uses local calculations and rule-based analysis, not a generative AI model or external AI API.
- Offline functionality is available after the application resources have been cached.
- Clearing browser data or changing the hosting origin may make existing records inaccessible. Keep regular JSON backups.
- Backups and exported reports are not encrypted. Store and share them carefully.
- Fonts and icons may load from external providers when online; local display fallbacks are available. These resource requests do not include financial records.
- Financial forecasts are estimates based on recorded transactions, not guarantees or mandatory spending limits.

## Technology Stack

- HTML5
- CSS3
- Vanilla JavaScript
- IndexedDB
- Canvas API for report rendering
- Service Worker and Web App Manifest

## Project Structure

```text
.
├── index.html              # Application shell
├── style.css               # Visual identity and responsive styles
├── app.js                  # UI, financial logic, and local storage
├── demo.js                 # Local demo data generator
├── manifest.webmanifest    # PWA configuration
├── sw.js                   # Service worker and offline caching
├── .nojekyll               # GitHub Pages configuration
├── README.md
└── assets/
    ├── icon-192.png
    ├── icon-512.png
    ├── icon-dark.png
    └── demo-60days.json
```

## Release Notes

### v3.6.3

- Fixed Smart Summary layout and styling across screen sizes.
- Improved backup restoration and demo entry on the welcome screen.
- Refined final due-date placement on commitment cards.
- Linked all three customizable spending shortcuts to existing expense categories.

### v3.6.2

- Added a dedicated settings section for three customizable spending shortcuts.
- Updated monthly commitment types: electricity, water, internet, installment, and other.
- Added the optional 60-day demo experience.
- Updated application information and developer contact details.

## Credits

- [Tajawal](https://fonts.google.com/specimen/Tajawal) — Arabic typography, distributed through Google Fonts.
- Uicons by [Flaticon](https://www.flaticon.com/uicons).

## Developer

**Raed AlZahrani**  
Design & Development  
[Rudyzhrani@gmail.com](mailto:Rudyzhrani@gmail.com)

## Contributing

Contributions are welcome. Open an issue to report a bug or propose an improvement, or submit a pull request with a clear description and relevant test results. Please use fictional financial data in screenshots and bug reports, and avoid sharing personal records or backup files.

## License & Copyright

Copyright © 2026 Raed AlZahrani.

The original Darahim source code is released under the [MIT License](LICENSE). You may use, modify, distribute, and commercially use the licensed code, provided that the copyright and permission notice are retained as required by the license.

The Darahim name, logo, application icons, and original visual identity are excluded from this source-code license. Permission to use the code does not imply permission to use Darahim branding or claim affiliation with the original project.

Third-party fonts, icons, and other assets remain subject to their respective licenses. See [NOTICE.md](NOTICE.md) and preserve applicable notices and attribution requirements when redistributing or modifying the project.

The software is provided as is, without warranty. Darahim is a personal finance tracking tool and does not provide professional financial advice.

---

<div align="center">
  <img src="assets/icon-192.png" width="36" alt="Darahim logo">
  <br>
  <strong>Darahim</strong>
  <br>
  Designed and developed by Raed AlZahrani.
</div>
