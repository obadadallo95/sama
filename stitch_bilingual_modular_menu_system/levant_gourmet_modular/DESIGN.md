---
name: Levant Gourmet Modular
colors:
  surface: '#f8f9fa'
  surface-dim: '#d9dadb'
  surface-bright: '#f8f9fa'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f4f5'
  surface-container: '#edeeef'
  surface-container-high: '#e7e8e9'
  surface-container-highest: '#e1e3e4'
  on-surface: '#191c1d'
  on-surface-variant: '#5a413e'
  inverse-surface: '#2e3132'
  inverse-on-surface: '#f0f1f2'
  outline: '#8e706d'
  outline-variant: '#e2beba'
  surface-tint: '#b32725'
  primary: '#81000a'
  on-primary: '#ffffff'
  primary-container: '#a51c1c'
  on-primary-container: '#ffb7af'
  inverse-primary: '#ffb4ab'
  secondary: '#944a00'
  on-secondary: '#ffffff'
  secondary-container: '#fc8f34'
  on-secondary-container: '#663100'
  tertiary: '#2d3f51'
  on-tertiary: '#ffffff'
  tertiary-container: '#445669'
  on-tertiary-container: '#b8cbe1'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdad6'
  primary-fixed-dim: '#ffb4ab'
  on-primary-fixed: '#410002'
  on-primary-fixed-variant: '#910910'
  secondary-fixed: '#ffdcc5'
  secondary-fixed-dim: '#ffb783'
  on-secondary-fixed: '#301400'
  on-secondary-fixed-variant: '#713700'
  tertiary-fixed: '#d1e4fb'
  tertiary-fixed-dim: '#b5c8df'
  on-tertiary-fixed: '#091d2e'
  on-tertiary-fixed-variant: '#36485b'
  background: '#f8f9fa'
  on-background: '#191c1d'
  surface-variant: '#e1e3e4'
typography:
  category-header:
    fontFamily: Epilogue
    fontSize: 28px
    fontWeight: '800'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  item-name-de:
    fontFamily: Work Sans
    fontSize: 16px
    fontWeight: '700'
    lineHeight: '1.4'
  item-name-ar:
    fontFamily: Work Sans
    fontSize: 18px
    fontWeight: '700'
    lineHeight: '1.4'
  description:
    fontFamily: Work Sans
    fontSize: 12px
    fontWeight: '400'
    lineHeight: '1.5'
  price:
    fontFamily: Epilogue
    fontSize: 16px
    fontWeight: '700'
    lineHeight: '1'
  meta-label:
    fontFamily: Work Sans
    fontSize: 10px
    fontWeight: '600'
    lineHeight: '1'
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 4px
  gutter: 16px
  margin: 24px
  container-padding: 12px
  item-gap: 8px
---

## Brand & Style

The design system is built on a "Rich Commercial" aesthetic that prioritizes appetite appeal and high-density information architecture. It avoids the trend of minimalist "empty space" in favor of a vibrant, modular grid that mirrors the abundance of a professional Mediterranean kitchen.

The brand personality is authentic, energetic, and meticulously organized. It aims to evoke a sense of tradition through its structured layout while maintaining a contemporary edge through sharp photography and high-contrast typography. The style can be described as **High-Contrast / Bold** with **Tactile** influences, utilizing borders and structured modularity to create a sense of premium physical production.

Key characteristics include:
- **Bilingual Symmetry:** An equal weight given to German and Arabic, ensuring neither language feels like a secondary translation.
- **Visual Satiety:** Use of deep, warm tones that are psychologically linked to hunger and comfort.
- **Professional Rigor:** A strict modular grid that ensures even with hundreds of items, the user can navigate the menu intuitively.

## Colors

The color palette is designed to be "appetite-stimulating." It uses **Deep Red** as the primary anchor for category headers and critical UI elements, providing a traditional restaurant feel. **Warm Orange** serves as an accent color for price tags, highlights, and promotional badges, adding a dynamic energy.

**Charcoal** (Tertiary) provides the necessary weight for professional typography and structural borders, grounding the more vibrant colors. The background is a very light gray/off-white to prevent the "starkness" of pure white, making the high-quality food photography pop without creating visual fatigue during long reading sessions.

## Typography

This design system employs a dual-font strategy to balance impact with readability. **Epilogue** is used for high-impact category headers and prices, providing a modern, geometric character that feels premium and "editorial." 

**Work Sans** is used for all body text, item names, and descriptions. It was chosen for its exceptional legibility at small sizes and its neutral, professional tone. 

**Bilingual Handling:**
- **German (DE):** Left-aligned, using standard weights.
- **Arabic (AR):** Right-aligned. Since Arabic script naturally appears smaller than Latin script at the same point size, the Arabic item names are scaled slightly larger (18px vs 16px) to maintain visual parity.
- **Numbers:** Use Western Arabic numerals (1, 2, 3) across both languages for consistency in pricing and indexing.

## Layout & Spacing

The layout utilizes a **Fixed Modular Grid**. The canvas is divided into vertical columns (typically 3 or 4 depending on page width) with clear internal borders. 

Each menu section (e.g., "Pizza", "Salat") is contained within a defined module. Spacing is dense but organized, utilizing a 4px baseline shift. This density is intentional, mirroring the "comprehensive" nature of traditional professional menus. 

Photography is integrated directly into the modules, either as circular thumbnails flanking the item names or as large, full-bleed "hero" blocks that break the grid to add visual interest and "flavor" to the page.

## Elevation & Depth

This design system rejects flat design in favor of **Tonal Layers** and **Bold Borders**. 

- **Structural Depth:** Hierarchy is established through high-contrast color blocks (Red headers vs Light Gray backgrounds) rather than shadows.
- **Borders:** Thin (1px) charcoal or light-gray dividers are used to separate individual food items and category sections, creating a clean, architectural look.
- **Photography:** Images should have a subtle "lift" using a very soft, low-opacity ambient shadow (Alpha 0.1) to make the food appear tactile and "sitting on the page" rather than embedded in it.
- **Callouts:** "Special" or "New" items use a solid orange fill, creating depth through color intensity rather than Z-axis elevation.

## Shapes

The shape language is primarily **Soft (Level 1)**. 

- **Containers:** Section containers and cards use a 0.25rem radius to maintain a professional, slightly traditional feel without the aggressiveness of sharp corners.
- **Thumbnails:** Food thumbnails alternate between perfect circles (for appetizers/sides) and squares with the system-standard 0.25rem radius (for mains/pizzas) to provide visual variety.
- **Badges:** Price tags and allergen labels use slightly more rounded corners (0.5rem) to distinguish them as interactive or high-info elements.

## Components

### Menu Item Row
The core component of the system. It consists of a horizontal flex container:
- **Left/Start:** German Item Name (Bold) over Description (Regular).
- **Center:** Flexible space or dot-leader for visual connection.
- **Right/End:** Arabic Item Name (Bold) over Arabic Description.
- **Price Anchor:** Placed consistently to the right of the German text or centered between the two languages in a dedicated price column.

### Category Header
A full-width block using the Primary Red background with white text. It contains the category name in both languages (German Left, Arabic Right) in the `category-header` type style.

### Price Tags with Variants
For items like Pizza or Drinks with multiple sizes, use a horizontal stack of prices with the size label (e.g., "28cm", "0.5L") in a small `meta-label` above the price.

### Food Thumbnails
Circular or square image containers with a 1px charcoal border. These should be placed either to the left of the German text or as a cluster at the bottom of a category module.

### Allergen/Info Chips
Small, high-contrast numeric indicators (e.g., ¹, ², ³) placed immediately after the item name in a muted secondary color.

### Grid Dividers
Vertical and horizontal lines using the Tertiary color at 15% opacity to maintain the modular structure without overwhelming the content.