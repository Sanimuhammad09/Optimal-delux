---
name: Verdant Professionalism
colors:
  surface: '#fcf9f8'
  surface-dim: '#dcd9d9'
  surface-bright: '#fcf9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f2'
  surface-container: '#f0eded'
  surface-container-high: '#eae7e7'
  surface-container-highest: '#e5e2e1'
  on-surface: '#1b1c1c'
  on-surface-variant: '#41493e'
  inverse-surface: '#303030'
  inverse-on-surface: '#f3f0ef'
  outline: '#717a6d'
  outline-variant: '#c0c9bb'
  surface-tint: '#2a6b2c'
  primary: '#00450d'
  on-primary: '#ffffff'
  primary-container: '#1b5e20'
  on-primary-container: '#90d689'
  inverse-primary: '#91d78a'
  secondary: '#755750'
  on-secondary: '#ffffff'
  secondary-container: '#ffd7ce'
  on-secondary-container: '#7a5b54'
  tertiary: '#363d33'
  on-tertiary: '#ffffff'
  tertiary-container: '#4d5449'
  on-tertiary-container: '#c1c8ba'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#acf4a4'
  primary-fixed-dim: '#91d78a'
  on-primary-fixed: '#002203'
  on-primary-fixed-variant: '#0c5216'
  secondary-fixed: '#ffdad2'
  secondary-fixed-dim: '#e5beb5'
  on-secondary-fixed: '#2b1611'
  on-secondary-fixed-variant: '#5c403a'
  tertiary-fixed: '#dee5d6'
  tertiary-fixed-dim: '#c2c9bb'
  on-tertiary-fixed: '#171d14'
  on-tertiary-fixed-variant: '#42493e'
  background: '#fcf9f8'
  on-background: '#1b1c1c'
  surface-variant: '#e5e2e1'
typography:
  display-lg:
    fontFamily: Manrope
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Manrope
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Manrope
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-md:
    fontFamily: Manrope
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Manrope
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Manrope
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 8px
  section-padding-desktop: 120px
  section-padding-mobile: 64px
  gutter: 24px
  margin-safe: 32px
  max-width: 1280px
---

## Brand & Style

The design system is rooted in the concepts of growth, reliability, and modern efficiency. It targets professional stakeholders in sectors requiring high trust and operational excellence. The aesthetic is a blend of **Corporate Modern** and **Minimalism**, characterized by expansive white space that allows content to breathe and a structured hierarchy that communicates authority.

The emotional response should be one of stability and "quiet confidence." Visuals are crisp and precise, avoiding unnecessary ornamentation in favor of functional clarity. High-quality photography, when used, should feature natural lighting and professional environments to reinforce the "earthy" yet "deluxe" brand narrative.

## Colors

The palette is derived from nature but refined for a corporate context. 

- **Primary:** A deep Forest Green used for primary actions, brand accents, and key headers to signify growth and institutional strength.
- **Secondary:** A rich Umber used sparingly for accents, supporting text, or specific decorative elements to ground the palette.
- **Tertiary:** A very light Sage used for background sections and container fills to soften the transition between pure white and high-contrast text.
- **Neutral:** A range of greys starting from a near-black ink for maximum legibility, down to slate greys for secondary information.

The default mode is light, emphasizing transparency and cleanliness. Dark backgrounds are reserved for high-impact call-to-action sections or footers to provide a firm visual anchor.

## Typography

This design system utilizes **Manrope** for all text roles. Manrope’s geometric yet humanist qualities provide a modern, technical feel that remains approachable.

Headlines use semi-bold and bold weights with tighter letter-spacing to create a strong visual presence. Body text is set with generous line-height to ensure comfortable reading across long-form reports or service descriptions. Labels and small metadata use increased letter-spacing and uppercase styling to differentiate them clearly from body prose.

## Layout & Spacing

The layout follows a **Fixed Grid** model for desktop, centered on the screen with a maximum width of 1280px to ensure line lengths remain readable. 

- **Grid:** A 12-column system is used for desktop (72px columns, 24px gutters).
- **Rhythm:** Spacing follows an 8px linear scale. Vertical rhythm is driven by large section paddings (120px) to create the "Lux" feel of the brand.
- **Responsive Behavior:** On tablet, the grid shifts to 8 columns with 24px margins. On mobile, it shifts to a single-column layout with 16px gutters and 20px safe-area margins. Content blocks reflow vertically, and display typography scales down for accessibility.

## Elevation & Depth

Visual hierarchy is established primarily through **Tonal Layers** and **Low-Contrast Outlines**. 

Shadows are used extremely sparingly—only to indicate interactivity or modal overlays. When applied, they are "Ambient Shadows": high-blur (24px+), low-opacity (4-6%), and slightly tinted with the primary green to maintain a soft, integrated look. 

Card elements typically sit on the Tertiary background or use a 1px border in a light grey (#E0E0E0) rather than heavy shadows, maintaining the flat, professional aesthetic found in high-end corporate platforms.

## Shapes

The design system employs **Soft** roundedness. A standard radius of 4px (0.25rem) is used for buttons and inputs, providing a hint of approachability while maintaining a precise, engineered feel. 

Larger containers like cards or image wrappers use a 12px (0.75rem) radius to soften the overall composition. Full-pill shapes are reserved exclusively for "Status Chips" or "Tags" to distinguish them from functional buttons.

## Components

- **Buttons:** Primary buttons feature a solid Forest Green fill with white text. Secondary buttons use a Forest Green 1px outline with a transparent background. Hover states should involve a subtle shift to a darker shade of green.
- **Input Fields:** Use a 1px slate-grey border. On focus, the border transitions to Primary Green with a very soft, tinted outer glow (2px spread).
- **Cards:** Cards should have a white background, 1px light-grey border, and 24px internal padding. They should be used to group related service features or team profiles.
- **Chips:** Small, pill-shaped indicators. For status (e.g., "Active"), use a light green background with dark green text. For categories, use the Tertiary background with Secondary Umber text.
- **Lists:** Icon-led lists are preferred. Use small, circular Primary Green backgrounds for white checkmark icons to denote features or benefits.
- **Visual Dividers:** Use horizontal lines in the lightest neutral shade (#F5F5F5) to separate distinct content groups within a single section without breaking the vertical flow.