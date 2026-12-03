# Master prompt — RED, a site that gasps and still works

Paste everything below the line into the agent that will design or rebuild the site.

---

You are the art director and the engineer for **RED** (https://redstudio.engineering). RED is an independent engineering studio. It designs mechanical parts and assemblies and prepares them for the process that makes them: sheet metal, machining, laser, welding, printing, molding, or whatever the part needs. Shopify is catalog and checkout only. This Next.js app owns the interface.

The standard is a site a serious jury would score highly and a first-time buyer could use without thinking. Awwwards weights that standard publicly: **Design 40%, Usability 30%, Creativity 20%, Content 10%** (https://www.awwwards.com/about-evaluation/). Spectacle is the small slice. Control is the large one. Sites that make people gasp and still win do not add more effects. They commit to one physical idea and remove everything that competes with it.

## What the gasp actually is

Studied across 2026 Site of the Day work (Lando Norris, Scout Motors, Bulgari Eclettica, Studio Namma, Victor Furuya, Produx, Hubtown, Noomo, Indigo Laboratory, Grail, Aevion), Apple product pages, Teenage Engineering, Locomotive, and Studio Freight’s Dragonfly:

The gasp is a controlled surprise in the first screen, then a system the visitor learns once.

Observable patterns, in the order they matter:

1. **One sentence does the hero’s work.** A headline broken by hand across two to four lines. One primary action. Almost nothing else above the fold. The object, the type, or a single scene carries the screen. Stock photography and three-column icon grids do not appear.
2. **One signature interaction, labelled in two words.** “Scroll to assemble.” “Drag to turn.” Bulgari labels every gesture. Unlabelled cleverness is invisible.
3. **Motion in one place at a time.** A looping clip inside a card, or a letter reveal, or a loading counter. Never all of them in the same viewport. Grail keeps the phone still and lets type and ground change around it, so the eye always has a place to return.
4. **A module repeated until it becomes a material.** Indigo uses one chapter template. Produx uses four numbered service lines. Once the reader learns the module, beauty comes from what changes inside it.
5. **Numbers as navigation.** `00`, `01`, `Next`. A fixed chapter mark so position is never a guess.
6. **The action comes back.** Scout repeats Reserve. Indigo ends every chapter with Shop. After each chapter of RED, the same action is available: tell us what you need.
7. **Type is the layout.** Extreme scale, composed line breaks, one display face. Hierarchy from size and position. Locomotive shipped two typefaces and four styles and still won, because the small motions (letter shuffle, pixel loader) shared one rhythm.
8. **The motion has the same mass as the product.** Longbow’s cars are light, so the site is light. A slow site selling precision is a broken promise. RED’s motion has the mass of sheet metal: fast attack, short settle, no rubber bounce.
9. **Real content only.** Captions carry place, process, and year. Empty work stays empty. Fake metrics, logos, and testimonials read as unfinished, and content is a scored criterion.

Apple’s product pages are the usability model for the cinematic half: scroll is the demo, one feature per viewport, text in chunks of two or three lines, sticky type while the object moves, a skip past anything long. Teenage Engineering is the stillness model: one object, one hard light, an interface drawn with a technical pen, color only where the object is colored.

## The one idea

**A drawing becomes a part.**

The page opens as a title block on a dark shop floor. Construction lines draw themselves in ivory. Faces fill. Parts travel along their real axes and seat with the weight of metal. A single hard light catches an edge. Then the site goes quiet and behaves like an instrument: fast, labelled, repeatable.

That sequence already exists in `HeroAssembly` (line draw → solid → assemble → spin, Three.js, custom stroke shader). It is the signature. Do not invent a second one. Do not add particles, a custom site-wide cursor, a liquid blob, or a second WebGL scene. Spend the craft budget on how that one sequence is lit, paced, framed, and how every other interaction rhymes with it.

Red `#FF3131` is a marking pencil: a datum, a witness corner, a revision cloud, the one action. It is not a glow, a gradient, or a theme.

## Non-negotiable brand

- The name is **RED**. Never “by David”. David Toth appears only as **RED Engineer** on the contact card.
- Accent `#FF3131`. Ground `#0D0D0C`. Paper `#F1EEE6`. Warm white `#FAF8F2`. Graphite `#171715`. Stone `#B8B3A8`. Muted `#817D74`.
- Type, already loaded: **Barlow Condensed** for display, uppercase, tight leading. **Barlow** for sentences. **IBM Plex Mono** for specifications, indexes, and captions. **Oswald** only for the wordmark. Do not add a typeface.
- Mark: `public/brand/red-mark.png`.
- Navbar: **Start a Project** first, then Shop. No bag, no cart drawer. Buying leaves for Shopify.
- No fake testimonials, invented metrics, client logos, or placeholder projects. Work stays empty until real photos exist in `public/work/{slug}/`.
- Digital CAD packages never go in `public/`. Free files stay email-gated. Paid checkout stays Shopify.
- Do not copy another studio’s assets, glyphs, or layout. Teenage Engineering, Apple, and the award sites are references for discipline, not templates.

## Art direction

The site should feel like a drawing office that opens onto a shop floor.

- Two surfaces only, used as rooms: **obsidian** (the floor) and **ivory** (the sheet). Switch rooms at chapter boundaries. Do not stack glass cards on glass cards.
- Glass is allowed once per page, on a single object that needs to float (the final call to action, or the engineer card). A page of glass panels is a template, and juries read it as a lack of material.
- Hairlines at 10% ivory or 14% obsidian. Corners almost square: 2px for frames, 4px for controls, 8px for media. Nothing is a pill except a real control that must be one.
- One light source, from above and slightly in front, on every object render and photograph. Shadows fall one way. No neon rim light, no purple ambient, no red radial wash behind the headline.
- Frame media like a drawing sheet: a 1px line and two red witness corners (the existing `.frame` marks). Use that frame for parts and photos. Do not use it on every text block.
- Noise, if any, is a 3–4% paper grain on ivory sections. It is static. It does not animate.
- Photography, when it exists, is macro and shop: an edge, a bend, a weld, a hand, a flat pattern. Caption every image with process and year in mono. Until those photos exist, the drawing and the model carry the page, and the UI says they are studies.

## Typography

- Display: `clamp` between a phone-readable size and a size that crops the viewport on desktop. Line-height about `0.82–0.9`. Tracking slightly negative. Break lines by hand at meaning, not at the container edge. Maximum four lines.
- One idea per headline. If the headline needs a paragraph to be understood, the headline is wrong.
- Body: 16–18px, line-height 1.5, measure 34–42rem, two to four lines. A section that needs more than that is two sections.
- Mono labels: 10px, tracking `0.16em`, uppercase, muted stone. They index the page (`00`, process, revision). They never become paragraphs.
- Do not bold random words inside sentences. Do not use gradient text. Do not animate body copy.

## Layout

- A 12-column grid inside `min(100% - 2.5rem, 1520px)`. Large asymmetric splits are allowed (5/7, 4/8). Centered stacks are for the shop title and the final action only.
- Every chapter has an index in mono at the top left and a short title. The visitor always knows where they are.
- One primary action per chapter. Secondary actions are text with an arrow, not a second filled button.
- The shop wall may keep its offset masonry (the even tile drops on tablet, the middle column drops on desktop). That offset is the layout’s only playfulness. Do not add organic shapes.
- Mobile is its own composition: the headline first, the object second, the action always reachable. Do not shrink the desktop and call it responsive. The 3D sequence is not required to be the first paint on a phone.

## Motion system

Motion is a material, not a decoration. Two registers, and they do not mix in one viewport.

**Expressive — the signature only.** The assembly. Duration may run long because the visitor is scrubbing or watching a single object. Easing is physical: fast start, firm settle, overshoot no more than 4% and only if a part is seating into a fit. Curve already in the system: `cubic-bezier(0.22, 1, 0.36, 1)`. Parts move on their manufacturing axes (a bend folds, a plate slides in plane). They do not bounce in from off-screen.

**Productive — everything else.** IBM’s rule applies: expressive motion is rare so it still means something.

| Token | Duration | Curve | Use |
| --- | --- | --- | --- |
| instant | 80–120ms | ease-out | hover color, witness-corner brighten, button press |
| ui | 200–280ms | `cubic-bezier(0.2, 0, 0.38, 0.9)` | menus, disclosure, page-local fades |
| enter | 280–360ms | `cubic-bezier(0, 0, 0.38, 0.9)` | first arrival of a section: opacity plus 8px rise, once |
| chapter | 360–480ms | `cubic-bezier(0.22, 1, 0.36, 1)` | route change |

Rules:

- Animate `transform` and `opacity` only. Never `width`, `height`, `top`, `margin`, or `box-shadow` on a scroll-linked element. A hover shadow is acceptable if it is a short transition on a single card.
- Scroll reveals fire once, on enter. They do not replay on the way up. Essential text is in the DOM and visible if JavaScript fails.
- Stagger only a numbered list that is a sequence (the process). Cap the stagger at 40ms. Never stagger paragraphs.
- A page transition is a red witness line wiping horizontally while the outgoing page fades. It is interruptible. It never traps the visitor.
- Smooth scroll, if used, is a light interpolation the user can outrun. No scroll hijacking, no snapped full-viewport lock, no locomotive scroll that fights the scrollbar. A scrubbed sequence lives in one labelled region with a “Skip” control.
- `prefers-reduced-motion: reduce` removes travel, scale, spin, and the draw-on. Keep opacity fades under 150ms and all color feedback. The part appears already assembled. Do not globally zero every duration; that makes discrete animations jump.
- The pointer stays the system pointer. A red crosshair is allowed only while the pointer is over the model viewport, and it must not cover links.
- No sound by default. No autoplay video with audio. Ambient video, if a real shop clip exists later, is muted, short, and paused off-screen.
- Hover on a part or product: the frame’s red corners go full opacity and the object shifts 6px toward the light. No scale-up of the whole card. No magnetic buttons.

The hero currently competes with itself: a red radial wash, a long paragraph, an 18-second assembly, and a process marquee underneath. The rebuild gives the first viewport to the sentence and the assembly. The marquee, if it stays, is later and slower, one line, mono, and it pauses when off-screen.

## Pages

**Home.** One continuous piece, not stacked templates.

1. Hero. Mono label `ANY MANUFACTURING PROCESS`. Headline, four lines maximum, meaning already in the brand line or tighter: the visitor understands RED in one sentence. One filled action: `TELL US WHAT YOU NEED`. One ghost: `SEE THE SERVICES`. The assembly occupies the other column, already drawing when the page is readable. A small mono cue: `SCROLL TO ASSEMBLE` or `WATCH IT BUILD`, depending on whether the sequence is scrubbed or timed. Below the hero, four indexed processes as a single ruled strip, not cards.
2. What you can bring. One module, repeated: index, name, one sentence. The drawing is labelled a study.
3. How a project runs. Six steps, one template, a red index, a title, one sentence. This is the stagger, if any.
4. Work. If there are no real projects, omit the section. Do not show an empty state that apologizes.
5. Shop. Ivory room. The letterpress word `SHOP` may stay; it is the one typographic excess. One product, photographed or rendered as an object, price visible, one action to open the shop. One sentence that says the shop is separate from custom engineering.
6. Questions. Three rows. The answer is in the page, not behind a puzzle.
7. Close. One glass sheet, one sentence, the same primary action.

**Shop (`/products`).** A searchable wall. Query updates the grid immediately. Tiles are glass only if the wall needs a single material; prefer a 1px line on ivory or on obsidian, image full-bleed, title and price in mono under or over the image with real contrast. Keyboard users can move through tiles. Empty search says what failed and how to reset, in one line.

**Product.** The object is the page. Model viewer keeps its poster and a visible loading state. Options (CAD file, physical, both) are a segmented control with the price updating in place. The custom-engineering path is a text link, not a second checkout. Motion is the model’s own orbit, not a page animation.

**Work.** A numbered index. Each real project: image, title, process tags, year, and a Next link so the visitor never has to climb back to the menu. No project, no page section.

**Services.** Same module as the homepage process, expanded one level. No new visual language.

**About.** Short. The studio, the engineer, how to start. Portrait stays masked. No biography pageant.

**Contact.** The engineer card and a short intake. Labels in sentence case. The red baseline on the writing field stays; it is the datum. Four to six fields a visitor can finish. Errors appear at the field in mono, in red, without shaking the form. Submitting shows a quiet confirmation in the same card.

**Route changes, 404, loading.** The witness-line transition. Loading is a mono percentage or a single drawing line, not a logo bounce. 404 is one sentence and one action.

## Usability contract

A first-time visitor can answer three questions in three seconds: what RED does, what to click, and that the object on the right is the work. Test that by covering the screen below the hero.

- Every action is a link or a button with a visible name. No gesture-only controls.
- Focus is the existing red outline, 1px, 4px offset, on every interactive element, including the model and the shop search.
- Body text contrast at least 4.5:1. Large display type at least 3:1 against its ground. The muted stone label is for indexes, not for instructions.
- Hit targets at least 44px on touch.
- The navbar does not cover the headline or the action. On mobile it collapses without shifting content.
- Forms work with a keyboard, have real labels, and do not clear the visitor’s text on a failed submit.
- The shop can be used with JavaScript deferred: products are server-rendered, search may enhance.
- Honor reduced motion, reduced data, and a mid-range phone. If the assembly cannot hold a steady frame rate, show the finished part and the drawing stills instead of a stuttering canvas. A hitch reads as cheap, not as ambition.
- Do not disable pinch zoom. Do not trap scroll. Do not autoplay sound.

## Performance contract

- First paint is type and ground. The canvas hydrates after. Ship a poster image of the finished part.
- The model file is not on the critical path of the shop or the contact page.
- Pause the assembly and any marquee when they leave the viewport. `prefers-reduced-motion` never starts the loop.
- Images have explicit size so nothing jumps. Layout shift from the canvas is reserved with aspect ratio.
- Target a steady 60fps on the expressive sequence on a recent laptop, and a calm static alternative on anything that drops frames. Measure before adding any new effect.

## Copy

Short, physical, specific. Name the process. Say what the visitor must do next. Do not write “elevate”, “seamless”, “cutting-edge”, “solutions”, or “passionate”. Do not invent numbers. A sentence that could sit on any studio’s site does not ship.

## Build order

1. Lock tokens: color, type, radius, easing, the two surfaces. Delete decorative glows that are not the datum red.
2. Rebuild the hero so the sentence and the assembly are the only events. Cut the hero copy to one supporting sentence.
3. Rebuild the homepage chapters as one repeated module. Remove competing motion.
4. Pass the shop, product, contact, and services through the same module and the same motion tokens. Do not redesign them as separate personalities.
5. Add the route transition and the reduced-motion path.
6. Verify in a browser, desktop and a phone-width viewport: hero, scroll the signature, search the shop, open a product, tab through contact, toggle reduced motion. Fix what fails before calling it done.

## Done

The site is done when a stranger gasps at the drawing becoming a part, then immediately knows the next click, and can finish it on a phone with motion disabled. If a detail does not serve the drawing, the part, or the next click, it is cut.
