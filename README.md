# Portfolio — Editorial Edition

A premium, editorial-style single-page portfolio built with React, Tailwind CSS,
and Framer Motion. Warm ivory palette, Playfair Display + Inter typography,
soft cream gradients, and quiet motion throughout.

## 1. Run it locally

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`).

To create a production build:

```bash
npm run build
npm run preview
```

## 2. The only file you need to edit

**`src/data/portfolioData.js`**

Every piece of text on the site — your name, title, bio, stats, skills,
projects, timeline entries, contact details — lives in this one file as
plain JavaScript objects and arrays. Every component imports from it and
renders whatever is there. Nothing is hard-coded inside the components.

To customize the site:

1. Open `src/data/portfolioData.js`.
2. Find every value wrapped in `[BRACKETS]`, e.g. `[YOUR NAME]`,
   `[PROJECT TITLE]`, `[YOUR EMAIL]`.
3. Replace each placeholder with your real content. Leave the key names
   (`name`, `title`, `skills`, etc.) untouched — the components read those
   exact keys.
4. Save the file. The dev server will hot-reload automatically.

You never need to open or edit anything inside `src/components/` to update
content. Those files only define layout, styling, and animation — editing
them changes the *design*, not the *content*.

### Adding or removing items

Some sections are driven by arrays, so you can add or remove entries freely:

- `hero.badges` — the small technology pills in the hero
- `hero.floatingCards` — the six floating cards on the right of the hero
  (works best with exactly 6, since positions are hand-placed)
- `skillGroups` — add a new `{ category, skills }` object for a new skill
  category, or add/remove strings inside a `skills` array
- `projects` — add or remove `{ title, description, image, tech, github, demo }`
  objects; the grid reflows automatically
- `timeline` — add or remove entries; each needs a `type` of one of:
  `internship`, `hackathon`, `achievement`, `leadership`, `certification`,
  `academic` (this controls which icon and label are shown)
- `beyond` — add or remove `{ title, text }` cards

### Project images

Set `project.image` to a path (e.g. `/projects/my-project.png`, placed in
the `public/projects/` folder) or a full URL. Until you replace the
placeholder, the card shows a neutral placeholder icon instead of a broken
image.

### Resume link

`hero.ctaSecondary.href` — point this at your hosted resume PDF (e.g. a
link to a file in `public/`, or an external URL).

### Contact form

The form in the "Let's Connect" section is wired up on the front end and
shows a confirmation state on submit. To actually deliver messages, connect
`handleSubmit` in `src/components/Contact.jsx` to a form backend of your
choice (Formspree, EmailJS, a serverless function, etc.) — this is the one
place outside the data file you'll need to touch, since it involves logic
rather than content.

## 3. Structure

```
src/
  data/
    portfolioData.js   ← edit this file to customize the site
  components/
    Navbar.jsx
    Hero.jsx
    Journey.jsx        (My Journey)
    Skills.jsx          (Technical Expertise)
    Projects.jsx         (Selected Work)
    Experience.jsx        (Experience & Highlights)
    Beyond.jsx              (Beyond the Screen)
    Contact.jsx                (Let's Connect)
    Footer.jsx
    SectionHeading.jsx  (shared editorial heading used by every section)
  App.jsx
  main.jsx
  index.css
```

## 4. Design tokens

Colors, fonts, shadows, and radii are defined once in `tailwind.config.js`
and `src/index.css`, so retheming (e.g. swapping the champagne accent) can
be done in one place without touching individual components.
