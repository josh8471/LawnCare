---
name: Verdant Precision
colors:
  surface: '#f4fafd'
  surface-dim: '#d4dbdd'
  surface-bright: '#f4fafd'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eef5f7'
  surface-container: '#e8eff1'
  surface-container-high: '#e2e9ec'
  surface-container-highest: '#dde4e6'
  on-surface: '#161d1f'
  on-surface-variant: '#414844'
  inverse-surface: '#2b3234'
  inverse-on-surface: '#ebf2f4'
  outline: '#717973'
  outline-variant: '#c1c8c2'
  surface-tint: '#3f6653'
  primary: '#012d1d'
  on-primary: '#ffffff'
  primary-container: '#1b4332'
  on-primary-container: '#86af99'
  inverse-primary: '#a5d0b9'
  secondary: '#006c48'
  on-secondary: '#ffffff'
  secondary-container: '#92f7c3'
  on-secondary-container: '#00734d'
  tertiary: '#152b1c'
  on-tertiary: '#ffffff'
  tertiary-container: '#2a4131'
  on-tertiary-container: '#93ad98'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#c1ecd4'
  primary-fixed-dim: '#a5d0b9'
  on-primary-fixed: '#002114'
  on-primary-fixed-variant: '#274e3d'
  secondary-fixed: '#92f7c3'
  secondary-fixed-dim: '#75daa8'
  on-secondary-fixed: '#002113'
  on-secondary-fixed-variant: '#005235'
  tertiary-fixed: '#cee9d3'
  tertiary-fixed-dim: '#b3cdb7'
  on-tertiary-fixed: '#092012'
  on-tertiary-fixed-variant: '#354c3b'
  background: '#f4fafd'
  on-background: '#161d1f'
  surface-variant: '#dde4e6'
typography:
  display-lg:
    fontFamily: Montserrat
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-lg-mobile:
    fontFamily: Montserrat
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
  headline-md:
    fontFamily: Montserrat
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Work Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Work Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Work Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1200px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 48px
---

## Brand & Style
The brand personality is professional, industrious, and dependable. It positions the service as a premium yet accessible local authority in lawn care. The aesthetic should evoke the feeling of a freshly manicured estate: clean lines, vibrant health, and meticulous order.

The design style is **Modern Corporate** with a focus on **Precision Minimalism**. It utilizes heavy white space to symbolize "room to breathe" and cleanliness. Visual interest is driven by high-quality, high-saturation photography of lush landscapes and professional-grade machinery. The interface should feel structured and reliable, avoiding unnecessary decorative clutter to emphasize the quality of the work itself.

## Colors
The palette is rooted in the natural lifecycle of a healthy lawn. 
- **Primary (Forest Green):** Used for headers, primary buttons, and authoritative elements to establish trust and depth.
- **Secondary (Grass Green):** Used for highlights, success states, call-to-action accents, and iconography to represent growth and vitality.
- **Tertiary (Mint Mist):** A very light green used for subtle background sections and card surfaces to maintain brand consistency without overwhelming the eye.
- **Neutral (Dark Slate):** Used strictly for typography and borders to ensure high contrast and professional legibility. 
- **Base (Clean White):** The foundation of the UI, providing a crisp backdrop for photography and content.

## Typography
The typography system balances the strength of **Montserrat** for headings with the high legibility of **Work Sans** for functional text.
- **Headlines:** Use Bold and Semi-Bold weights to create a sense of permanence and reliability. Display sizes should use slight negative letter spacing for a more "locked-in," professional look.
- **Body:** Work Sans is chosen for its neutral, versatile character, ensuring that service descriptions and "Why Choose Us" lists are easy to scan.
- **Hierarchy:** Maintain a clear vertical rhythm. Sub-headers should use the Secondary Grass Green color to draw the eye to key value propositions.

## Layout & Spacing
The layout follows a **Fixed Grid** model on desktop and a **Fluid Fluid** model on mobile. 
- **Grid:** A 12-column system is used for desktop (1200px max width). Content blocks like "Our Services" should be arranged in 3 or 4 column spans to allow for ample breathing room.
- **Rhythm:** Use an 8px base unit. Section vertical padding should be generous (80px to 120px on desktop) to reinforce the premium, high-quality brand positioning.
- **Mobile Adaptivity:** At the 768px breakpoint, the grid collapses to a single column. Horizontal margins reduce to 16px. Service cards transition from a horizontal grid to a vertical stack.

## Elevation & Depth
Depth is conveyed through **Tonal Layering** and **Ambient Shadows**. 
- **Surfaces:** Use the Tertiary (Mint Mist) color for background containers to separate sections (e.g., the "Why Choose Us" section) from the primary white background.
- **Shadows:** Apply very soft, diffused shadows to cards and buttons. Shadows should have a large blur radius (16px - 24px) and low opacity (5-10%) using a Primary Forest Green tint rather than pure black to keep the design "organic."
- **Interactive States:** On hover, cards should lift slightly (y-axis shift) and the shadow should become slightly more pronounced to provide tactile feedback.

## Shapes
The shape language uses **Rounded** corners to feel approachable yet modern. 
- **Standard Elements:** Buttons, input fields, and small UI elements use a 0.5rem (8px) radius.
- **Containers:** Large service cards and image containers use a 1rem (16px) radius.
- **Icons:** Icons should be contained within circular backgrounds or have slightly rounded terminals to match the UI's geometry.
- **Dividers:** Use thin (1px) lines in the Tertiary color or subtle "vibrant green" accents for section breaks.

## Components
- **Buttons:** Primary buttons are Solid Forest Green with White text. Secondary buttons (e.g., "View Services") use a Forest Green outline with a subtle Grass Green hover state.
- **Service Cards:** Feature a top-aligned icon in Grass Green, a Semi-Bold Montserrat title, and Work Sans body text. Use a 1px border in the Tertiary color or a soft shadow for definition.
- **Value Props (Why Choose Us):** Use Grass Green checkmarks paired with bolded labels. This section should have a Tertiary background to differentiate it from service listings.
- **Lead Capture/Estimate Form:** Input fields should have a clean Slate border that thickens and changes to Grass Green on focus.
- **Chips/Badges:** Use for status or categories (e.g., "Fully Insured"). These should have a Grass Green background with Dark Slate or White text, utilizing a pill-shape (radius 3).
- **Photography Containers:** Images of lawns should always have rounded corners. Use a subtle inner-glow or border to ensure photography feels integrated into the layout.