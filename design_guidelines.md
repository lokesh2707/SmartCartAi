# SmartCart AI - Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from Amazon's trusted e-commerce interface and Instacart's intuitive shopping list management, creating a familiar yet modern shopping experience with AI-powered capabilities as the hero feature.

## Core Design Elements

### A. Color Palette
**Light Mode (Primary)**
- Primary: #FF9900 (Amazon Orange) - CTAs, buttons, key actions
- Secondary: #232F3E (Dark Navy) - Headers, navigation, footers
- Background: #FFFFFF (White) - Main canvas
- Text: #0F1111 (Near Black) - Primary text
- Success: #067D62 (Green) - Confirmations, success states
- Accent: #007185 (Teal) - Links, secondary actions
- Neutral Gray: #F3F3F3 - Card backgrounds, subtle dividers
- Border: #DDDDDD - Soft borders and dividers

**Dark Mode**
- Background: #131A22 (Deep Navy)
- Surface: #232F3E (Dark Navy) - Cards, elevated elements
- Text: #FFFFFF (White) - Primary text
- Text Secondary: #CCCCCC - Descriptive text
- Maintain Primary #FF9900 for CTAs (stands out beautifully on dark)

### B. Typography
**Font Stack**: 'Amazon Ember', 'Inter', 'Roboto', -apple-system, sans-serif
- Hero/Display: 42px/48px bold (upload area headline)
- H1: 32px/40px bold (page titles)
- H2: 24px/32px semibold (section headers)
- H3: 18px/24px semibold (card titles, product names)
- Body Large: 16px/24px regular (primary content)
- Body: 14px/20px regular (descriptions, details)
- Small: 12px/16px regular (metadata, secondary info)

### C. Layout System
**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16 (p-2, m-4, gap-6, py-8, px-12, space-y-16)
- Component padding: p-4 (small), p-6 (medium), p-8 (large)
- Section spacing: py-12 (mobile), py-16 (desktop)
- Grid gaps: gap-4 (tight), gap-6 (standard), gap-8 (spacious)
- Container max-width: max-w-7xl (1280px)

### D. Component Library

**Navigation**
- Sticky header with #232F3E background, white text
- Logo left, search bar center, cart icon right
- Mobile: Hamburger menu with slide-out drawer

**AI Upload Zone (Hero Feature)**
- Prominent positioning: Top of homepage, min-height of 400px
- Dashed border (#FF9900) drag-and-drop area
- Large upload icon and "Upload Shopping List" text
- Supports both handwritten/printed lists
- Visual feedback: Border changes to solid #067D62 on successful upload
- Show preview thumbnail of uploaded image

**Product Grid**
- Desktop: 4 columns (grid-cols-4), Tablet: 3 columns, Mobile: 2 columns
- Card design: White background, subtle shadow on hover
- Product image: Aspect ratio 1:1, rounded corners
- Product name: Truncate at 2 lines with ellipsis
- Price: Bold, #FF9900 color
- Add to Cart button: Full-width, orange primary button

**Shopping Cart**
- Sticky side panel (desktop) or bottom sheet (mobile)
- Cart items: Horizontal layout with thumbnail, name, quantity controls, price
- Quantity controls: Minus/Plus buttons flanking number input
- Subtotal and total: Bold typography, clear hierarchy
- Checkout button: Large, prominent, #FF9900

**Checkout Flow**
- Single-page checkout with clear progress indicator
- Order summary card on right (desktop), top (mobile)
- "Pay Now" button: Extra large, full-width on mobile
- Success animation: Checkmark with #067D62 background

**Receipt PDF**
- Clean, print-friendly design
- Header: SmartCart AI branding
- Order details table: Items, quantities, prices
- Total prominently displayed
- Download automatically triggers post-purchase

### E. Animations
**Minimal & Purposeful**
- Upload zone: Subtle pulse on drag-over
- Cart icon: Bounce animation when item added
- Success states: Scale-in checkmark animation
- Loading states: Simple spinner for AI processing
- Avoid heavy page transitions

## Images
**Hero Section**: Large banner image (1920x600px) showing a person shopping with smartphone or holding a shopping list, overlaid with semi-transparent #232F3E gradient (opacity 60%) to ensure text readability. Upload zone sits centered over this image.

**Product Images**: High-quality product photography with white backgrounds, consistent 1:1 aspect ratio throughout catalog.

**Empty States**: Friendly illustrations for empty cart and no search results scenarios.

## Key Interactions
- Upload area: Click to browse OR drag-and-drop
- Product cards: Hover reveals quick-view option
- Cart: Real-time updates with smooth animations
- Buttons: Subtle scale transform on hover (scale-105)
- Mobile: Touch-friendly targets (min 44px height)

## Mobile Responsiveness
- Upload zone: Full-width on mobile, centered on desktop
- Product grid: 2 columns mobile, 4 columns desktop
- Cart: Bottom drawer on mobile, side panel on desktop
- Navigation: Collapsible hamburger menu below 768px
- Touch targets: Minimum 44px for all interactive elements