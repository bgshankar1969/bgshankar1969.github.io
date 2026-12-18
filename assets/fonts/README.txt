Sri Eminent Tech Solutions — Fonts folder
=========================================

The website uses two open-source Google Fonts:

  * Sora     — headings and display text (weights 400–800)
  * Manrope  — body text, navigation and buttons (weights 400–800)

By default these fonts are loaded from the Google Fonts CDN (see the
<link> tags in the <head> of every HTML page). No font files are required
in this folder for the site to work, which keeps the pages fast and the
package small.

--------------------------------------------------------------------------
Optional: self-host the fonts (for example, on a network with no CDN access
or if you prefer not to make third-party requests)
--------------------------------------------------------------------------
1. Download the font families in WOFF2 format from https://fonts.google.com
   (Sora and Manrope), with a Latin subset at minimum.
2. Save the .woff2 files in this folder, e.g.:
       assets/fonts/sora-latin-600.woff2
       assets/fonts/sora-latin-700.woff2
       assets/fonts/sora-latin-800.woff2
       assets/fonts/manrope-latin-400.woff2
       assets/fonts/manrope-latin-600.woff2
       assets/fonts/manrope-latin-700.woff2
       assets/fonts/manrope-latin-800.woff2
3. Add @font-face rules to the top of assets/css/style.css, for example:

   @font-face {
     font-family: 'Sora';
     font-style: normal;
     font-weight: 600;
     font-display: swap;
     src: url('../fonts/sora-latin-600.woff2') format('woff2');
   }

   (Repeat for each weight, then the same for Manrope.)
4. Remove the three Google Fonts <link> tags (preconnect x2 + stylesheet)
   from the <head> of every HTML page. The CSS variables --font-head and
   --font-body in assets/css/style.css already reference 'Sora' and
   'Manrope' first, so the design will continue to work unchanged.

Font licences
-------------
Sora and Manrope are distributed under the SIL Open Font License 1.1.
Keep the licence files provided by Google Fonts together with any
self-hosted font files.
