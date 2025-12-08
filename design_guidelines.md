# Personal Brand Website - Master Esthetician Design Guidelines

## Design Approach

**Reference-Based Approach**: Drawing inspiration from premium beauty and wellness brands (Glossier, high-end salon websites, beauty professional portfolios) combined with modern service business layouts. Focus on visual storytelling, trust-building, and showcasing transformation results.

**Core Principles**:
- Luxurious yet approachable aesthetic
- Image-first storytelling to showcase expertise
- Clean, sophisticated layouts that let work speak for itself
- Mobile-optimized (primary device for beauty service browsing)

---

## Typography

**Font Families** (Google Fonts):
- **Headings**: Playfair Display (serif) - elegant, feminine, professional
  - Hero headline: 4xl to 6xl, font-weight: 700
  - Section headings: 3xl to 4xl, font-weight: 600
  - Subsection headings: 2xl, font-weight: 600
- **Body**: Outfit or Inter (sans-serif) - clean, modern readability
  - Body text: base to lg, font-weight: 400
  - Emphasis text: font-weight: 500-600
  - Small text/captions: sm, font-weight: 400

---

## Layout System

**Spacing Primitives**: Use Tailwind units of **2, 4, 6, 8, 12, 16, 20, 24** (e.g., p-4, gap-8, my-12, py-20)

**Container Strategy**:
- Full-width sections with inner `max-w-7xl` for main content
- Text-focused sections: `max-w-4xl`
- Reading content: `max-w-prose`

**Grid Patterns**:
- Services: 3-column grid (lg:grid-cols-3, md:grid-cols-2, grid-cols-1)
- Portfolio/Gallery: Masonry-style or 2-3 column grid
- Testimonials: 2-column (lg:grid-cols-2)

---

## Page Structure

### 1. Hero Section (80-90vh)
**Layout**: Split layout with professional headshot occupying 40-50% width
- Left: Large professional portrait (warm, welcoming expression)
- Right: Headline, tagline, primary CTA
- Include subtle trust indicators below CTA: "Licensed Master Esthetician • 10+ Years Experience"

### 2. Services Showcase
**3-Column Grid** with rich service cards:
- Icon from Heroicons (sparkles, scissors, hand, etc.)
- Service name (heading)
- 2-3 sentence description
- "Learn More" link
- Services: Master Esthetics (facials, peels, skincare), Cosmetology (hair styling, coloring), Nail Technology (manicures, nail art)

### 3. Portfolio/Gallery Section
**Masonry Grid Layout** (Pinterest-style):
- Before/after image pairs in card format
- Hover overlay with service type label
- Mix of facial transformations, hair work, nail designs
- 15-20 portfolio images showcasing range of work

### 4. About Section
**2-Column Layout**:
- Left: Professional bio, journey story, philosophy
- Right: Credentials grid (certifications, education, specializations)
- Include lifestyle/workspace image showing professional environment

### 5. Testimonials
**2-Column Card Grid**:
- Client photo (optional placeholder)
- 5-star rating display
- Quote text
- Client name and service received
- 6-8 testimonials total

### 6. Contact/Booking Section
**Split Layout**:
- Left: Contact form (name, email, phone, service interest dropdown, message, preferred date/time)
- Right: Business information (location, hours, phone, email, social links)
- Include small map placeholder or location image

### 7. Footer
**Rich Footer**:
- Top row: Newsletter signup ("Beauty Tips & Updates")
- Middle row: Quick links (Services, Portfolio, About, Contact), Social media icons
- Bottom row: Copyright, credentials, trust badges

---

## Component Library

**Navigation**:
- Sticky header with transparent-to-solid background on scroll
- Logo/name left, menu items right
- Mobile: Hamburger menu with slide-in drawer
- CTA button: "Book Consultation"

**Buttons**:
- Primary: Rounded, generous padding (px-8 py-4), bold text
- Secondary: Outline style
- Buttons over images: Backdrop blur effect

**Cards**:
- Service cards: Soft shadow, hover lift effect (subtle)
- Portfolio cards: Minimal border, image-focused
- Testimonial cards: Bordered, light background

**Form Elements**:
- Input fields: Rounded borders, focus states with subtle glow
- Labels: Small, positioned above inputs
- Validation: Inline error messages

**Icons**: Heroicons (via CDN) - use outline style for consistency

---

## Images

**Required Images**:
1. **Hero**: Professional headshot/portrait - warm, confident, approachable (high-quality, well-lit)
2. **Portfolio Gallery**: 15-20 images showing:
   - Facial before/afters (skin transformations)
   - Hair styling work (color, cuts, styling)
   - Nail art designs and manicure work
3. **About Section**: Workspace/studio image or lifestyle photo showing professional environment
4. **Service Icons**: Use Heroicons, not images

**Image Treatment**:
- Maintain consistent aspect ratios within sections
- Professional photography quality
- Soft, natural lighting preferred
- Include diversity in portfolio examples

---

## Responsive Behavior

- **Mobile (base)**: Single column, stack all elements, full-width images
- **Tablet (md:)**: 2-column grids where applicable, hero can remain stacked
- **Desktop (lg:)**: Full multi-column layouts, split hero, masonry gallery

**Spacing Adjustments**:
- Mobile: py-12, gap-6
- Tablet: py-16, gap-8
- Desktop: py-20 to py-24, gap-12

---

## Accessibility

- Consistent form input styling throughout
- Proper heading hierarchy (h1 → h2 → h3)
- Alt text for all portfolio images describing transformations
- Keyboard navigation for all interactive elements
- ARIA labels for icon-only buttons

---

## Animations

**Minimal, purposeful animations**:
- Fade-in on scroll for sections (subtle)
- Hover lift on service/testimonial cards (2-4px translate)
- Smooth scroll navigation
- No distracting or excessive motion