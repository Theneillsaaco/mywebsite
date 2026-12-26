// Single place to edit who you are. Everything on the home page reads from here.

export const profile = {
    name: 'Isaac',
    role: 'Prospective Aerospace Engineering Student',
    location: 'Dominican Republic',
    tagline:
        'I build things across systems programming, web, embedded and desktop tooling, from physics engines in .NET to Robots.',
    // Search engines and link previews show this (keep it under ~160 characters).
    seoDescription:
        'Isaac De Peña, software developer and prospective aerospace engineering student from the Dominican Republic. Projects in F#, C#, Astro, Qt/QML and NixOS.',
    about: [
        "I'm a Prospective Aerospace Engineering Student and software developer from the Dominican Republic. I like working close to the metal as much as I like building polished interfaces, and I usually end up doing both in the same project.",
        'Lately that means F# and C# for engineering software, Astro and TypeScript for the web, QML for desktop UI, and a fully declarative NixOS setup that I tune way too much.',
    ],
    facts: [
        { icon: 'location-on', label: 'Based in', value: 'Dominican Republic' },
        { icon: 'code', label: 'Focus', value: 'Systems, web and embedded' },
        { icon: 'terminal', label: 'Setup', value: 'NixOS + Hyprland' },
    ],
    github: 'https://github.com/Theneillsaaco',
    email: 'isaacdepena18@gmail.com',
} as const;

export const stack = [
  { group: 'Languages', icon: 'code', items: ['C#', 'F#', 'TypeScript', 'Nixlang', 'C++', 'Lua', 'Python', 'Java'] },
  { group: 'Web', icon: 'language', items: ['Astro', 'Svelte', 'Tailwind', 'MDX'] },
  { group: 'Systems & embedded', icon: 'memory', items: ['.NET', 'Qt / QML', 'Postgres', 'SQLite', 'Arduino', 'Nixos', 'Arch Linux'] },
  { group: 'Tools', icon: 'build', items: ['Nix', 'docker', 'Git', 'GitHub Actions'] },
] as const;

export const nav = [
  { href: '/', label: 'Home', icon: 'home' },
  { href: '/portfolio', label: 'Portfolio', icon: 'work' },
  { href: '/blog', label: 'Blog', icon: 'article' },
  { href: '/#contact', label: 'Contact', icon: 'mail' },
] as const;
