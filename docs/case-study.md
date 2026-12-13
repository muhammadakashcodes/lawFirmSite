# Case Study: Figma to Code for a Law Firm Website

**Role:** Frontend developer · **Stack:** HTML5, Tailwind CSS, vanilla JS · **Type:** Figma-to-code conversion (portfolio project)

## The brief

A client sends a Figma link for a dark, gold-accented law firm landing page and asks for a pixel-accurate, responsive build. The design had desktop frames only, so mobile and tablet behavior was part of the job.

## Process

1. **Requirements first.** I wrote requirements from the design: sections, colors, typography, buttons, responsive rules, accessibility rules, folder structure and build steps.
2. **Design tokens.** Colors, type scale and gradients went into the Tailwind config, so every component uses the same values.
3. **Shared components.** Buttons, headings, icon style and form fields were built once and reused.
4. **Section by section.** Header and menu, hero, practice areas, values, lawyer cards, contact bar, form and footer.
5. **Audit and launch.** Automated accessibility checks, contrast calculations, link checks, self-hosted fonts and deployment.

## Challenges and solutions

- **No mobile design.** The hero becomes a full-width darkened photo with text below the face, the vertical name tabs become horizontal bars, and the values stack under the statue.
- **Contrast.** White text on the original gold gradient was too light, so I used a darker gold for text bars. Error text uses a lighter rose with an "Error:" prefix, so color is not the only signal.
- **Gradient heading.** The gold gradient text falls back to a solid color in forced-colors mode.
- **Accessible menu.** The mobile menu is a modal dialog: the rest of the page is made inert, focus is trapped, Esc closes it, and focus returns to the toggle.
- **Form.** Fields have linked labels and errors, a live status region, and a Formspree backend with a spam honeypot.

## Results

| Metric | Result |
|---|---|
| Pages | 4 (home from Figma; blog and two lawyer profiles added) |
| Lighthouse mobile | Performance [x] · Accessibility [x] · Best Practices [x] · SEO [x] |
| Page weight | [x] KB |
| Breakpoints tested | 320, 375, 768, 1024, 1440 |

[Add side-by-side screenshots: Figma frame and the finished page.]

## What I would do next

Add real content and profile pages, optimize the photos further, and add a cookie-free analytics option.

## Credits

Design: "Elegant Dark Law Firm Website" by Naghmeh, Figma Community, licensed under CC BY 4.0 (https://www.figma.com/community/file/1560266700490212315/elegant-dark-law-firm-website). Changes: converted to code, added mobile and tablet layouts, a sticky header, a blog and two lawyer profile pages. Photos come from the design file; replace them with licensed images before client delivery.
