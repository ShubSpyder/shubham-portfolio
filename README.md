# Shubham's Portfolio

A modern, responsive personal portfolio website built with **Next.js (App Router)**, **React**, **TypeScript**, and **Tailwind CSS**.

## Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router with static export)
- **UI Library:** [React](https://react.dev/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) via `@tailwindcss/postcss`
- **UI Components:** [daisyUI](https://daisyui.com/)

## Features

- **Responsive Design:** Optimized for both desktop and mobile views.
- **Dynamic Sidebar:** Collapsible sidebar with active-route navigation links.
- **Theming:** Light and dark mode toggle persisted in `localStorage`, initialized before paint to avoid flashing.
- **Static Export:** Configured with `output: 'export'` and `trailingSlash: true` for seamless AWS S3 / CloudFront hosting.
- **Reusable Components:** Modular components like `HorizontalCard` and section components for the CV page.

## Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) (v20.9+ or v22) installed.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/ShubSpyder/shubham-portfolio.git
   cd shubham-portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Build for production (static export to `out/`):**
   ```bash
   npm run build
   ```

5. **Run linter:**
   ```bash
   npm run lint
   ```

## Project Structure

```
src/
├── app/
│   ├── contact/page.tsx   # Contact page
│   ├── cv/page.tsx        # CV page
│   ├── projects/page.tsx  # Projects page
│   ├── globals.css        # Global styles and Tailwind/daisyUI configuration
│   ├── layout.tsx         # Root layout, metadata, and theme bootstrap script
│   └── page.tsx           # Home page
├── assets/                # Images and static assets
├── components/
│   ├── cv/                # CV section components
│   ├── AppShell.tsx       # Client drawer layout shell
│   ├── Header.tsx         # Mobile menu & theme toggle header
│   ├── HorizontalCard.tsx # Reusable project card
│   └── Sidebar.tsx        # Navigation sidebar & social links
└── data/                  # Project and CV data modules
```

## Customizing

- **Sidebar Colors:** Edit `src/app/globals.css` to adjust `--color-sidebar-bg` and `--color-sidebar-active`.
- **Navigation:** Update `navLinks` in `src/components/Sidebar.tsx` to add or modify menu items.
- **Content:** Update `src/app/page.tsx`, `src/data/projects.ts`, and `src/data/cvData.ts`.

For details on the Vite-to-Next.js migration, see [MIGRATION.md](./MIGRATION.md).

---

Made with ❤️ by Shubham
