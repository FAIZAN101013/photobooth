# Components and behaviour

| Pattern | Resting state | Interaction and checks |
| --- | --- | --- |
| Header | Transparent on hero, dark after scrolling | Hover or activate Experiences. Check keyboard focus, Escape and mobile menu. |
| Quick brief | Event, optional date and city | Pass values to the planner. Allow a flexible date. |
| Occasion guide | One expanded image | Vertical labels on desktop, horizontal rows on mobile. Arrow keys change the active panel. Explore three ideas selects the event. |
| Gallery | Nine experiences | Filter buttons expose pressed state. Opens a dialog with previous, next and an add action. |
| Keepsakes | Optional keychain | Mirror the planner checkbox in both directions. |
| FAQ | First question open | Open one response at a time and change the image. Preserve readable text without motion. |
| Photo selector | Three prints | Show three more cycles through nine photos. Selecting a print updates the form. |
| Brief | Event and venue required | Download a text file locally. Never imply a confirmed booking. |
| Footer | Three overlapping prints | Link to experiences, offer a keyboard-accessible return to top. |

Maintain visible focus, 44 px touch targets, reduced-motion alternatives and high contrast over photography. Test at 320, 375, 760, 1024 and 1440 px, including long service names. Use the site for functional controls. The Figma boards are editable visual references without prototype wiring or Auto Layout.
 
## Pricing

Essential, Signature and Premium are illustrative CAD packages. At 760 px or narrower, use one panel with Signature open initially. Switching tabs previews a package. Choose adds it to the downloadable brief. Premium includes keychains and restores the previous optional setting when deselected.
