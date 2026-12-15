# Stillparty handoff

Open the PNG files for a quick review. Foundations and Components show the visual system. Desktop and Mobile show the full page. SVG versions contain embedded photos and named groups.

## Import editable layers into Figma Desktop

1. Extract the entire ZIP and install both TTF files in Fonts. Restart Figma Desktop.
2. Open a blank Design file. Go to Plugins > Development > Import plugin from manifest. Select Figma/manifest.json.
3. Run Stillparty Design Kit from Plugins > Development. It adds a new page with four frames, local paint styles and text styles. Run once to avoid duplicates.
4. If Figma requires your own development ID, create a new local Design plugin without a UI and replace its code.js with the supplied code.js. Keep the new manifest and run the plugin.
5. Check font substitutions and wrapping before sharing. The importer works offline. It does not publish anything.

For a quick visual import, drag the SVG boards onto the canvas. SVG text handling varies by importer. The included PNGs are flat references. No native .fig file is included.

## Files

- DESIGN.md, TYPOGRAPHY.md and COMPONENTS.md describe usage.
- tokens.json and tokens.css contain portable values.
- Fonts contains desktop fonts, website fonts and licences.
- favicon.svg contains the star mark. photo-license.txt lists Pexels sources. Other portfolio imagery includes AI-generated examples.

## Hosting the website

Use the website repository, not the design ZIP. Open https://github.com/FAIZAN101013/photobooth/settings/pages and choose Deploy from a branch, main, /(root), Save. Wait for the Pages deployment in Actions. Visit https://faizan101013.github.io/photobooth/ after it succeeds. The compiled catalog.js is committed, so hosting needs no build command.
