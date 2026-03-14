# Design System Strategy: High-Performance Kineticism

## 1. Overview & Creative North Star
The core objective of this design system is to translate the raw energy of a high-intensity workout into a digital interface. We are moving away from the static, boxy layouts of traditional fitness trackers. 

**Creative North Star: "The Kinetic Pulse"**
This system treats the UI not as a flat screen, but as a high-performance cockpit. It is characterized by **intentional asymmetry**, where typography breaks grid lines to create a sense of forward motion, and **tonal depth**, where the interface feels like layered sheets of obsidian and glass. We use high-contrast accents to guide the eye toward "Power Zones"—the critical metrics and actions that drive athlete performance.

---

## 2. Colors: The Depth of the Dark Mode
Our palette is rooted in the `background` (#0e0e0e) to maintain a premium, focused atmosphere. The energy comes from the interplay between the cool precision of `primary` (Electric Neon Blue) and the heat of `secondary` (Blaze Orange).

### The "No-Line" Rule
**Static dividers are strictly prohibited.** Do not use 1px solid borders to separate sections. Boundaries must be defined through:
*   **Background Shifts:** Transitioning from `surface` to `surface-container-low` to define a new content block.
*   **Tonal Transitions:** Using `surface-container-high` for interactive elements against a `surface-dim` backdrop.

### Surface Hierarchy & Nesting
Treat the UI as physical layers. The deeper the content (less important), the closer it stays to `surface-container-lowest`. The more actionable the content, the higher it sits:
1.  **Base Layer:** `surface` (#0e0e0e)
2.  **Sectional Containers:** `surface-container-low` (#131313)
3.  **Interactive Cards:** `surface-container-high` (#201f1f)
4.  **Floating Elements:** `surface-bright` (#2c2c2c) with glassmorphism.

### Signature Textures & Gradients
To avoid a "flat" digital feel, use linear gradients (e.g., `primary` to `primary-container`) on high-impact components like progress rings and primary CTA buttons. This adds a sense of "glow" and "velocity" that solid fills cannot achieve.

---

## 3. Typography: Modern Precision
We pair **Space Grotesk** (Display/Headline) with **Manrope** (Body/Label) to balance aggressive energy with professional readability.

*   **Display & Headlines (Space Grotesk):** These are our "Power Types." Use `display-lg` and `headline-lg` with tight letter-spacing. Do not be afraid to let a headline bleed off the edge of a container or overlap a background image to create a sense of speed.
*   **Body & Labels (Manrope):** These are our "Data Types." Use `body-md` for instructional text. `label-sm` should be used for secondary metrics, always in `on-surface-variant` to maintain hierarchy.
*   **Speed & Power:** The condensed nature of Space Grotesk allows us to use larger font sizes without sacrificing horizontal space, perfect for quick-glance workout stats.

---

## 4. Elevation & Depth: Tonal Layering
Traditional drop shadows are too "soft" for this system. We achieve lift through light and transparency.

*   **The Layering Principle:** Place a `surface-container-highest` card on top of a `surface` background to create a natural, sharp lift.
*   **Ambient Glows:** When an element needs to "pop," use a glow instead of a shadow. Apply a 20% opacity `primary` color shadow with a 24px blur to mimic the look of a neon light reflecting on a dark surface.
*   **The "Ghost Border":** If accessibility requires a container edge, use the `outline-variant` token at 15% opacity. It should feel like a faint reflection on the edge of glass, not a drawn line.
*   **Glassmorphism:** Use `surface-variant` with a 20px Backdrop Blur for overlay modals and navigation bars. This keeps the user connected to the "energy" of the content behind the glass.

---

## 5. Components

### Buttons
*   **Primary:** Fill with `primary` (#8ff5ff) or a gradient to `primary-container`. Text is `on-primary` (#005d63). Use `full` roundedness for a streamlined, aerodynamic look.
*   **Secondary:** `surface-container-highest` background with a `primary` ghost border. 
*   **Sizing:** All buttons must have a minimum height of 56px to ensure "Large Touch Targets" for sweaty hands during workouts.

### Progress Indicators (Vibrant Pulse)
*   Use `secondary` (Blaze Orange) for "High Intensity" metrics (Heart Rate, Calories).
*   Use `primary` (Electric Blue) for "Flow" metrics (Duration, Distance).
*   Always use rounded caps on stroke ends to maintain a modern, friendly feel.

### Cards (The Kinetic Plate)
*   **Structure:** No dividers. Use 24px padding (`xl` spacing) to let data breathe.
*   **Interactions:** On hover/tap, a card should shift from `surface-container-low` to `surface-container-highest`.
*   **Asymmetry:** Place large numerical data (e.g., "145 BPM") in the top right, breaking the alignment of the text below it.

### Input Fields
*   **Default State:** `surface-container-highest` background with an `outline-variant` ghost border.
*   **Active State:** The border transitions to `primary` with a subtle 4px `primary` glow.

---

## 6. Do’s and Don'ts

### Do:
*   **Do** use extreme contrast. High-energy means `on-surface` (#ffffff) against `surface-container-lowest`.
*   **Do** lean into the "Condensed" feel of the typography for data-heavy screens.
*   **Do** use `primary` and `secondary` colors as "alerts" or "rewards"—keep them limited so they retain their power.

### Don't:
*   **Don't** use 1px solid dividers or borders. It breaks the "Kinetic" flow of the interface.
*   **Don't** use generic grey shadows. Use tinted glows or tonal shifts.
*   **Don't** crowd the screen. High-performance design requires "White Space" (or "Dark Space" in our case) to keep the user focused on the goal.
*   **Don't** use the `error` color for anything other than critical failure. Use `secondary` (Blaze Orange) for warnings or high-intensity states.

---

*Director's Final Note: Every pixel should feel like it's moving at 100mph. If a screen feels static, check your typography scale and your surface layering. Break the grid. Push the contrast.*