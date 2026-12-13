# Francis George | Law Firm Website

A responsive, accessible website for a solicitor advocate, converted from a Figma design. The design only covers a desktop landing page, so the mobile and tablet layouts, a blog page and lawyer profile pages were added on top.

**Live demo:** [add your link]

## Design credit and license

Based on **"Elegant Dark Law Firm Website"** by **Naghmeh** on the Figma Community:
[figma.com/community/file/1560266700490212315/elegant-dark-law-firm-website](https://www.figma.com/community/file/1560266700490212315/elegant-dark-law-firm-website)

Licensed under [Creative Commons Attribution 4.0 (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/).

**Changes made to the original design:**

- Converted the design to HTML, Tailwind CSS and vanilla JavaScript
- Designed mobile and tablet layouts (the Figma file has desktop only)
- Added three pages that are not in the Figma file (see below)
- Added a sticky header, a working contact form, a footer, keyboard and screen reader support
- Used a darker gold gradient behind white text so it passes colour contrast
- Replaced the placeholder text with sample copy and fixed the "ALorem" typo

This project is not affiliated with or endorsed by the original creator. Photos come from the design file; check their licenses, or replace them, before using the site commercially.

## Figma design vs this build

<table>
  <tr>
    <td width="50%"><img src="docs/figma-preview.jpg" alt="Preview of the original Figma design by Naghmeh" width="100%"></td>
    <td width="50%"><img src="docs/build-overview.jpg" alt="Desktop screenshot of this build, split into two columns" width="100%"></td>
  </tr>
  <tr>
    <td align="center"><sub>Original Figma design preview, by Naghmeh (CC BY 4.0)</sub></td>
    <td align="center"><sub>This build, desktop (home page)</sub></td>
  </tr>
</table>

## Pages

The Figma file contains one page, the home landing page. I added:

| Page | File | New or from Figma |
|---|---|---|
| Home | `index.html` | From Figma |
| Blog ("Legal insights", three sample articles) | `blog.html` | Added |
| Lawyer profile: Steve Edwards | `steve-edwards.html` | Added |
| Lawyer profile: Mary Johnson | `mary-johnson.html` | Added |

The "Read More" buttons on the lawyer cards open the profile pages, and the Blog link in the navigation opens the blog.

## Mobile and responsive

The site is fully responsive from 320px up to large desktops, with no horizontal scrolling. None of this was in the Figma file.

![Phone screenshots: hero, menu, lawyer card and contact form](docs/mobile-screens.jpg)

- Sticky header on desktop and phone: transparent over the hero, then solid and compact when you scroll
- Hamburger menu below 1024px, with Esc to close, a focus trap and focus returned to the button
- Hero photo, lawyer cards, values and form stack into single columns
- Touch targets of at least 44px and fluid type that scales with the screen

## Features

- Keyboard accessible: skip link, visible focus rings, logical tab order
- Screen reader support: landmarks, ordered headings, labelled form fields, announced errors and status messages
- Reduced-motion support and a forced-colors fallback for the gradient heading
- Contact form with validation, sent through Formspree with a spam honeypot
- Self-hosted fonts (Playfair Display and Inter) and WebP images

## Tech

HTML5, Tailwind CSS 3 (compiled with the CLI), vanilla JavaScript. No frameworks.

## Run locally

```bash
npm install
npm run dev     # watch and rebuild CSS
npm run build   # minified CSS for production
```

Open `index.html` in a browser. Commit `dist/output.css` when deploying.

## Structure

```
index.html, blog.html, steve-edwards.html, mary-johnson.html
src/input.css       Tailwind source, fonts, components
dist/output.css     compiled CSS
js/main.js          mobile menu and sticky header
js/form.js          validation and Formspree submit
assets/             images, icons, fonts
docs/               screenshots and case study
```

## Lighthouse (mobile)

| Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|
| [score] | [score] | [score] | [score] |

Run it in Chrome DevTools > Lighthouse on the deployed site.

## Deploy (GitHub Pages)

1. Push the project to a GitHub repository (the `node_modules` folder is ignored).
2. Settings > Pages > Deploy from a branch > `main` / root.
3. Add the live URL above, then submit the contact form once to confirm the Formspree activation email.

## Credits

- Design: Naghmeh, "Elegant Dark Law Firm Website", CC BY 4.0
- Fonts: Playfair Display and Inter (SIL Open Font License) via Fontsource
- Development: Muhammad Akash

Names, firm details and sample copy are fictional.
