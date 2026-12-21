# My website

Personal site: Astro 7 + MDX + Tailwind CSS v4 + Material 3 Expressive. Fonts: Google Sans (UI/body) and Google Sans Flex (display), self-hosted via Fontsource.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build
```

## Edit these first

| What | Where |
| --- | --- |
| Name, bio, links, stack, nav | `src/data/profile.ts` (set `email` to show the "Email me" button) |
| Theme color (light + dark, all roles) | `src/data/theme.ts` (`seedColor`) |
| Projects | `src/content/portfolio/*.mdx` (add `repo` / `demo` URLs in the frontmatter) |
| Domain | `site` in `astro.config.mjs` (enables canonical URLs) |

## Structure

```
src/
  components/  ui/ (Button, TopAppBar, NavigationBar, ThemeToggle, Footer)
               sections/ (Hero, About, Stack, FeaturedProjects, Contact)
               portfolio/ (ProjectCard, ProjectCover, TagFilter)
  layouts/     BaseLayout, PageLayout, ProjectLayout
  content/     portfolio/ (MDX, schema in src/content.config.ts)
  pages/       index, portfolio/index, portfolio/[...slug], 404
  styles/      global.css (Tailwind @theme tokens: springs, shapes, type + the few custom bits: ripple, scroll-driven, wavy progress, prose)
  lib/         theme.ts (seed -> Expressive color roles, build time), shapes.ts (morphable shape clip-paths), button.ts (button sizes/shapes), projects.ts
  icons/       custom SVGs (logo, github); UI icons come from Material Symbols
  assets/      add images here (use `cover` in project frontmatter)
```

Adding a project = adding one `.mdx` file. A blog later = a second collection in `content.config.ts`.
