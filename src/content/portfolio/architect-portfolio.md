---
title: Architect Portfolio
summary: A Spanish-language portfolio website for an architect, built with Astro and Tailwind, where each project is just a Markdown file.
order: 5
icon: apartment
tone: secondary
tags: [Web, Astro, Frontend]
stack: [Astro, Tailwind CSS, TypeScript, Markdown, GitHub Pages]
featured: true
---

A professional portfolio website for an architect, written in Spanish and my first project built with Astro. It presents built and designed projects, the architect's experience and a way for potential clients to get in touch. The goal was a fast, static, image-first site that the architect can grow without touching any component code: adding a project means adding one Markdown file.

## What I built

- **Project gallery:** a listing of projects with image, description, location, built area, year and tags, so a visitor can scan the whole body of work quickly.
- **Detail page per project:** generated from each project's slug (`/project/[slug]`), with the full description and images.
- **Content in Markdown:** every project lives in `src/content/projects/` with typed frontmatter (`title`, `description`, `date`, `type`, `location`, `meters`, `tags`, `img`). Save the file and the project appears on the site, with no CMS or database.
- **Experience and presentation page:** a section about the architect's background and way of working.
- **Contact section:** the single call to action for client inquiries.
- **Responsive, modern design:** Tailwind CSS with a layout, portfolio and UI component split, and SVG icons kept in their own folder.
- **Static deploy:** built with Astro and published on GitHub Pages under a sub-path, with the repo layout kept simple (`components/`, `content/`, `layouts/`, `pages/`, `styles/`, `assets/`).

## How I work

- **Content separated from code:** the architect edits Markdown, and I only touch components when the design changes.
- **Image-first:** an architecture portfolio sells through its images, so the layout gives them the space and the text stays short.
- **Small reusable pieces:** portfolio cards, layout and UI elements are separate components, so a new section reuses what already exists.
- **Iterate in the open:** the project has a long commit history, with the design refined step by step rather than built in one pass.

## What I learned

- This was my first project with Astro, so most of what I learned is Astro itself: file-based routing, components, layouts and dynamic routes like `/project/[slug]`.
- Content collections: keeping projects as Markdown files with structured frontmatter, and rendering them as pages without a CMS.
- Astro ships static HTML by default, which suits a portfolio: it is fast and cheap to host.
- Publishing to GitHub Pages under a sub-path, where links and assets have to respect the base path.
- Designing for a non-technical client: the simplest workflow, one file per project, is the one that actually gets used.
