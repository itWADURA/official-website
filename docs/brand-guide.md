# itWADURA brand pack

This guide inventories the identity currently used on the website. It is a starting point for team review, not a claim that every future use has been approved.

![itWADURA full logo in navy](../public/brand/itwadura-logo-navy.svg)

## Logo assets

The [brand folder](../public/brand/) contains the full monkey-and-wordmark logo and the monkey mark on its own. Use the full logo when introducing itWADURA; use the mark where space is limited, such as a favicon or avatar.

| Variant | Full logo | Mark |
| --- | --- | --- |
| Navy, for light backgrounds | [SVG](../public/brand/itwadura-logo-navy.svg) · [PNG](../public/brand/png/itwadura-logo-navy.png) | [SVG](../public/brand/itwadura-mark-navy.svg) · [PNG](../public/brand/png/itwadura-mark-navy.png) |
| Black, for light backgrounds | [SVG](../public/brand/itwadura-logo-black.svg) · [PNG](../public/brand/png/itwadura-logo-black.png) | [SVG](../public/brand/itwadura-mark-black.svg) · [PNG](../public/brand/png/itwadura-mark-black.png) |
| White, for dark backgrounds | [SVG](../public/brand/itwadura-logo-white.svg) · [PNG](../public/brand/png/itwadura-logo-white.png) | [SVG](../public/brand/itwadura-mark-white.svg) · [PNG](../public/brand/png/itwadura-mark-white.png) |

SVGs are scalable vectors. The transparent PNGs are 2,000 pixels wide: full logos are 2,000 × 1,782 px and marks are 2,000 × 2,257 px. Export derivatives at the dimensions required by the destination; keep the original aspect ratio. The website and older public URLs may also use legacy files outside this folder, so check usage before removing them.

The [existing logo notes](../public/brand/README.txt) specify clear space at least as high as the “I” in the wordmark, and ask that the logo not be stretched, recolored outside these variants, or given effects. Choose a version that remains legible on its background; do not place the white variant on white.

## Color

These are the existing website values, not a substitute for checking each pairing in its actual context.

| Role | Hex | Typical use |
| --- | --- | --- |
| Ink | `#0B1B33` | Primary dark text and surfaces |
| Navy | `#193B63` | Logo and secondary dark elements |
| Sky | `#8CCFF0` | Highlights and supporting accents |
| Orange | `#FF7A1A` | Calls to action and emphasis |
| White | `#FFFFFF` | Main background |
| Soft surface | `#F6F8FC` | Supporting backgrounds |

Check text and interactive-state contrast at the actual size and weight. Sky and orange should not be assumed to have sufficient contrast for small text on white.

## Typography

| Typeface | Website use | Source and license |
| --- | --- | --- |
| Plus Jakarta Sans | Display headings, weights 600, 700, and 800 | [Google Fonts source and OFL license](https://github.com/google/fonts/tree/main/ofl/plusjakartasans) |
| Geist | Body and interface text | [Vercel Geist source and OFL license](https://github.com/vercel/geist-font) |
| Geist Mono | Monospace text, such as technical labels | [Vercel Geist source and OFL license](https://github.com/vercel/geist-font) |

The website loads these with `next/font`; it does not include a separate downloadable font package in `public/brand`. Obtain fonts from their sources and retain the applicable license when redistributing them. The logo is an existing graphic; do not assume its wordmark uses any of the website's typefaces.

## Before wider use

- Confirm the editable logo masters and the ownership or license for every third-party asset.
- Agree on official social-image, avatar, print and presentation templates and export sizes before treating them as standards.
- Review this guide with the team. Do not invent customer results, testimonials or business claims when adapting the brand.
