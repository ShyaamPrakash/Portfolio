# Portfolio motion redesign

## Direction

The page opens on black with **SHYAAM P.** on one line and a processor made of luminous points. The visitor scrolls through its circuitry and comes out in a vertical reel of projects. Keep the top edge clear, use the system motion preference and retain direct links to the journey and work.

The current dark theme, removal of the floating pause button and small link interactions are in place. The following scenes are proposed work.

## First prototype — the project carousel

Build and review the reel first. Match the vertical movement, curved screen edges, changing previews and centered title treatment of the [Jishnu Mondal project showcase](https://jishnu-mondal.web.app/). Use original Shyaam P artwork.

- On desktop, center a landscape preview roughly 70% of the viewport width, capped at 66% of viewport height. Show part of the previous and next preview above and below with a slim black gap. At rest, the center feels almost flat. As each panel moves away, its edges bow, it tilts away from the viewer and the image dims. Scroll velocity briefly increases the bend. Reverse scrolling reverses the effect.
- Use a dark lower fade with a bold white project name and outlined **View project ↗** near the bottom center. Hover or keyboard focus fills the pill white, moves the arrow diagonally and reveals a short line about the project. Keep the title and link readable independently of the animation.
- Let natural page scrolling advance the reel. Map each project's distance from viewport center to a subdivided Three.js plane. Keep real project links and the text in HTML, aligned with the rendered panels. Use one scroll position as the source of truth for the visual state, keyboard navigation and touch. Release naturally at the ends. Back navigation returns to the selected project.
- On touchscreens, use nearly full-width panels, visible actions and a shallower curve. With reduced motion or unavailable WebGL, show flat posters in reading order. A single project gets a static hero frame. Preserve the existing GitHub link for empty and unavailable states.

### Project artwork

Each project gets an original, legible icon for compact displays and a larger moving scene for the reel. Use the same silhouette on the case-study page.

| Project | Icon | Moving preview |
| --- | --- | --- |
| BunkMart | A hostel key with a price-tag cutout | Two lit hostel windows exchange a parcel across a wireframe campus. |
| CanteenLedger | A thermal receipt with a cutlery mark | An order prints line by line, then the receipt folds into a ledger. |
| MLHousePricesEstimator | A house roof traced by a regression line | A scatter plot gathers into a house blueprint and a fitted line draws through it. |

Use the existing published order and identify artwork by immutable GitHub repository ID. New owner-approved projects get a neutral source-code icon and a typographic poster. Use approved recordings when available. Otherwise animate the original artwork as an illustration. Only the centered scene plays, for a short sequence that settles on its poster. Keep adjacent posters ready and free distant textures.

## Second prototype — the processor and story

Borrow the layered particle silhouettes and large type from [Echo](https://echooo.web.app/). Keep the metal contacts, square die and receding gates recognizable.

1. **Opening.** Sample points from the processor's surfaces, concentrating them along the pins, traces and die edges. Combine white and ice-blue points with a faint offset cobalt layer. Moving the pointer pushes nearby points aside to expose lit traces. They spring back as the pointer leaves. Keep the name legible and stationary during hover.
2. **Entry.** On the first screen of scrolling, the name moves up behind the processor. The die turns toward the viewer. The points peel away in depth, stream into the square opening and resolve into ASCII gate edges. Preserve continuous camera travel and reverse the sequence on scroll-up.
3. **Journey.** Replace the repeated rectangular text panels with large masked line reveals in open space alongside the tunnel. Use the four existing chapters. Circuit paths illuminate at PSG, nodes connect for algorithms, data travels between modules for projects, and the paths converge for class leadership. Ease the camera to a slow drift as each paragraph reaches reading position. On phones, keep artwork above text.
4. **Exit.** The last square gate widens into the first landscape frame. Its particles settle into BunkMart's artwork when BunkMart leads, or the first published project's poster otherwise. The word “Work” expands across the backdrop and clears as the reel comes into focus.
5. **Contact.** Let the last panel scroll away into black. Reveal the GitHub link and draw the chip outline once on hover or focus. Preserve the back-to-top link.

## Implementation and acceptance

- Reuse the existing Three.js renderer and GSAP ScrollTrigger. Share the renderer across the handoff, keep project data outside animation code and suspend drawing when offscreen or settled. Scale point count and resolution down for phones. Preserve a static first paint while WebGL initializes.
- Review a short desktop and mobile recording of the reel before tuning the rest. Capture the center frame, a half-scroll between projects, hover, focus, reverse scroll and return from a detail page. Verify that the image bends while letters stay sharp.
- Check native wheel, trackpad, touch and keyboard navigation. Verify that the Work link bypasses the tunnel, quick scrolling leaves no blank frame and the last project leads into contact without trapping the visitor.
- Test reduced motion at load and while running, missing WebGL, empty and single-project states, reordered projects and hidden repositories. Run the production build, type check, unit suite and browser suite.
