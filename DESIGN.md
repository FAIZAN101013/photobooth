# Stillparty design system

Stillparty is a Canadian photo booth portfolio concept. The site helps a host imagine the event, compare experiences and download a personal brief. It does not accept reservations.

## Visual direction

Use candid reactions, warm venue light and high contrast monochrome portraits. Give faces room on the right of the hero. Use paper borders only for physical prints. Reserve the coral star for the wordmark and small details on dark backgrounds.

## Colour

| Name | Hex | Use |
| --- | --- | --- |
| Paper | #FAF8F3 | Page and dropdown surfaces |
| Ink | #241F1B | Text on paper |
| Wine | #891E2E | Primary controls, selected filters and links |
| Coral | #FF725E | Star on dark backgrounds |
| Rule | #D7D0C4 | Dividers on paper |
| Footer | #1C1917 | Closing section |
| Cream | #FFF4E4 | Download action on dark surfaces |
| Merlot | #50101C | Centre of the planner gradient |

Use Wine with Paper for action text. Coral and Rule are decorative on light surfaces. The planner runs from #72192A through Merlot to #400F19 at 115 degrees.

## Layout and hierarchy

Start with a full-width portrait and a short planning form. Follow with occasion drawers, a filtered service collection, keepsakes, sample pricing, booking questions, the downloadable brief and a photo-print footer. Keep the reading order intact on narrow screens.

- Desktop content width is capped at 1440 px. Side margins are at least 6vw. Section spacing runs from 72 to 128 px.
- At 760 px and below use 5.5vw edges, a compact menu and four visible filter tabs. The collection uses two columns. Occasion recommendations use one.
- Use square photo crops in the gallery, generous unboxed text and thin rules. Keep the three-print footer stack away from the wordmark.
- Use the website CSS for responsive behaviour. Desktop and Mobile boards show representative compositions at 1440 and 390 px with shortened copy and simplified interactions.

## Delivery

See TYPOGRAPHY.md for sizing and fonts, COMPONENTS.md for states, and README.md for Figma. The JSON uses typed colour and dimension tokens. The optional CSS export uses an isolated --sp- prefix. The live website retains its existing CSS variables.

