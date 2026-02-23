# RTistic Landing Page Design Overview

> Complete design system documentation for RTistic - Premium Paper Craft Gifting Agency

## 📋 Table of Contents

1. [Brand Identity](#brand-identity)
2. [Color Palette](#color-palette)
3. [Typography](#typography)
4. [Page Structure](#page-structure)
5. [Section Breakdown](#section-breakdown)
6. [Design Elements](#design-elements)
7. [Interactive Elements](#interactive-elements)

---

## 🎨 Brand Identity

**Name:** RTistic  
**Tagline:** "Crafting Dreams Into Reality"  
**Established:** 2018  
**Location:** Mumbai, Maharashtra, India  
**Founder:** Rupali

**Mission:** To transform ordinary moments into extraordinary memories through handcrafted paper creations that tell your unique story.

---

## 🎨 Color Palette

### Primary Colors

| Color | Hex Code | Usage |
|-------|----------|-------|
| **Deep Plum** | `#2C0F24` | Primary brand color, headers, backgrounds, footer |
| **Ivory White** | `#F5F2EB` | Main background, text on dark backgrounds |

### Accent Colors

| Color | Hex Code | Usage |
|-------|----------|-------|
| **Gold Start** | `#C5A14E` | Primary CTA buttons, highlights, links |
| **Gold End** | `#E9D8A6` | Gradient endings, headings, soft accents |
| **Dusty Rose** | `#C68FA8` | Secondary buttons, decorative elements |
| **Muted Sage** | `#9BAA97` | Subtle accents, section headers |

### Gradients

- **Gold Gradient:** `linear-gradient(135deg, #C5A14E 0%, #E9D8A6 100%)`
- **Rose Gradient:** `linear-gradient(135deg, #C68FA8 0%, #9BAA97 100%)`

---

## ✍️ Typography

### Font Families

**Primary Font: Inter** (Sans-serif)
- Weights: 300, 400, 500, 600, 700
- Usage: Body text, navigation, buttons, general content

**Secondary Font: Playfair Display** (Serif)
- Weights: 400, 500, 600, 700
- Usage: Headings (h1-h6), logo, decorative text

### Type Scale

- **Hero Headings:** 4xl-6xl (36px-60px)
- **Section Headings (h2):** 4xl-5xl (36px-48px)
- **Sub-headings (h3):** 2xl-3xl (24px-30px)
- **Body Text:** base-xl (16px-20px)
- **Small Text:** sm-xs (12px-14px)

---

## 📐 Page Structure

### Section Order

1. **Header** (Fixed Navigation)
2. **Hero** (Above the fold)
3. **About** (Lazy loaded)
4. **Portfolio** (Lazy loaded)
5. **Services** (Lazy loaded)
6. **Testimonials** (Lazy loaded)
7. **FAQ** (Lazy loaded)
8. **Contact** (Lazy loaded)
9. **Footer**

### Loading Strategy

- **Immediate Load:** Header, Hero
- **Lazy Load:** All other sections for performance

---

## 📄 Section Breakdown

### 1. Header (Navigation)

**Position:** Fixed at top  
**Background:** Deep plum with backdrop blur  
**Height:** 64px

**Components:**
- Logo (40x40px, rounded)
- Navigation links (5 items)
- "Get Quote" CTA button
- Mobile hamburger menu

**Behavior:**
- Becomes semi-transparent on scroll
- Shows shadow when scrolled
- Hamburger menu on mobile devices

---

### 2. Hero Section

**Background:** Deep plum with subtle pattern  
**Layout:** Two-column grid (50/50 on desktop)

**Left Column (Content):**
- Main heading: "Crafting Dreams Into Reality"
- Subheading with company introduction
- Trust badges (3): Rating, Award Winning, Pan India Delivery
- 2 CTA buttons: "Explore Our Work", "Get WhatsApp Quote"
- Statistics (3): 500+ Clients, 1000+ Projects, 5+ Years

**Right Column (Visual):**
- Hero image (600x700px)
- Decorative frame
- Floating decorative elements

**Additional Elements:**
- Animated floral shapes
- Background pattern overlay
- Scroll indicator at bottom

---

### 3. About Section

**Background:** Ivory white  
**Layout:** Two-column grid

**Left Column (Content):**
- Section heading
- 2 paragraphs about company story
- Mission statement (gold gradient card)
- 4 feature cards in 2x2 grid:
  - Custom Design 🎨
  - Premium Quality ✨
  - Personal Touch 💝
  - Nationwide Delivery 🚚

**Right Column (Images):**
- 1 large image (500x400px)
- 2 smaller images (250x200px each)
- "Handmade" badge on one image
- Decorative background gradient

---

### 4. Portfolio Section

**Background:** Deep plum  
**Layout:** 3-column grid (responsive)

**Components:**
- Section heading and description
- Category filter (5 categories)
- Portfolio grid (9 items)

**Each Portfolio Card:**
- Image (fills top area)
- Title
- Category badge
- Description
- Client name
- Price (₹)
- CTA button

**Portfolio Categories:**
- All Work
- Weddings
- Corporate
- Personal Gifts
- Events

**Featured Projects:**
1. Elegant Wedding Invitations (₹8,500)
2. Corporate Gift Boxes (₹12,000)
3. Birthday Celebration Kit (₹3,200)
4. Festival Greeting Cards (₹4,500)
5. Anniversary Memory Book (₹6,800)
6. Corporate Event Materials (₹15,000)
7. Bridal Shower Favors (₹2,800)
8. Baby Shower Decorations (₹4,200)
9. Holiday Gift Wrapping (₹3,500)

**End CTA:**
- "Love What You See?"
- "Start Your Project" button

---

### 5. Services Section

**Background:** Ivory white  
**Layout:** 2-column grid for services

**4 Main Services:**

#### 1. Wedding Paper Crafts 💒 (Most Popular)
- Price: Starting from ₹5,000
- Timeline: 2-3 weeks
- 6 features listed
- Includes: Invitations, Save-the-dates, Menus, Place cards, Thank you notes

#### 2. Corporate Gifts 🏢
- Price: Starting from ₹2,000
- Timeline: 1-2 weeks
- 6 features listed
- Includes: Gift boxes, Branded stationery, Event materials, Welcome kits

#### 3. Event Decorations 🎉 (Most Popular)
- Price: Starting from ₹3,000
- Timeline: 1-2 weeks
- 6 features listed
- Includes: Banners, Centerpieces, Photo props, Backdrops, Table decorations

#### 4. Personal Gifts 🎁
- Price: Starting from ₹1,000
- Timeline: 1 week
- 6 features listed
- Includes: Greeting cards, Memory books, Gift boxes, Personalized items

**Process Section:**
5-step process with numbered badges:
1. Consultation
2. Design
3. Approval
4. Creation
5. Delivery

**End CTA:**
- Gold gradient background
- "Ready to Start Your Project?"
- 2 buttons: "Get Free Quote", "View Portfolio"

---

### 6. Testimonials Section

**Background:** Ivory white

**Statistics Bar (4 stats):**
- 500+ Happy Clients
- 1000+ Projects Completed
- 50+ Cities Served
- 98% Client Satisfaction

**Testimonials (4 reviews):**
1. **Priya Sharma** - Bride, Mumbai (5⭐)
   - Project: Wedding Invitation Suite
   
2. **Rajesh Kumar** - Corporate Client, Delhi (5⭐)
   - Project: Corporate Gift Packaging
   
3. **Anita Patel** - Event Organizer, Bangalore (5⭐)
   - Project: Baby Shower Decorations
   
4. **Vikram Singh** - Groom, Pune (5⭐)
   - Project: Complete Wedding Stationery

**Client Logos:**
Tata Group, Reliance, Infosys, Wipro, Mahindra, Godrej

**End CTA:**
- "Ready to Join Our Happy Clients?"
- 2 buttons: "Get Free Quote", "View Portfolio"

---

### 7. FAQ Section

**Background:** Deep plum  
**Layout:** Single column, accordion style

**10 FAQs Covered:**
1. How long does it take to complete a project?
2. What is your pricing structure?
3. Do you offer customization options?
4. What areas do you deliver to?
5. What materials do you use?
6. Can I see samples before placing an order?
7. What if I'm not satisfied with the final product?
8. Do you handle bulk orders for corporate clients?
9. How do I place an order?
10. Do you offer installation services for event decorations?

**Interaction:** Click to expand/collapse each question

**End CTA:**
- "Still Have Questions?"
- 2 buttons: "WhatsApp Us", "Contact Form"

---

### 8. Contact Section

**Background:** Deep plum  
**Layout:** Two-column grid

**Left Column - Contact Form:**
- Full Name (required)
- Email Address (required)
- Phone Number
- Service Interest (dropdown)
- Message (required, textarea)
- Submit button
- Success/error messages

**Right Column:**

**Contact Information (4 items):**
- 📧 Email: hello@rtistic.com
- 📞 Phone: +91 98765 43210
- 📍 Location: Mumbai, Maharashtra, India
- ⏰ Hours: Mon - Sat: 9AM - 7PM

**Social Media (4 platforms):**
- 📷 Instagram: @rtistic
- 📘 Facebook: RTistic
- 📌 Pinterest: RTistic
- 💬 WhatsApp: +91 98765 43210

**Quick Response Guarantee:**
- Gold gradient card
- ⚡ Icon
- "24-hour response promise"

---

### 9. Footer

**Background:** Deep plum  
**Layout:** 4-column grid (responsive)

**Column 1 - Company Info:**
- Logo and name
- Brief description
- Social media icons (4)

**Column 2 - Quick Links:**
- Home
- About
- Portfolio
- Services
- Contact

**Column 3 - Services:**
- Wedding Paper Crafts
- Corporate Gifts
- Event Decorations
- Personal Gifts
- Custom Designs

**Column 4 - Contact Info:**
- Email
- Phone
- Location

**Bottom Bar:**
- Copyright notice
- Links: Privacy Policy, Terms of Service, Refund Policy

---

## 🎭 Design Elements

### Border Radius
- Small: 8px (buttons)
- Medium: 16px (cards)
- Large: 24px (sections)
- Full: 9999px (badges, avatars)

### Shadows
- **Card Shadow:** `0 10px 30px rgba(0,0,0,0.1)`
- **Hover Shadow:** `0 20px 40px rgba(0,0,0,0.15)`
- **Glow Effect:** `0 0 20px rgba(197,161,78,0.1)`

### Animations
- **Fade In:** 0.6s ease-in-out
- **Slide Up:** 0.8s ease-out
- **Float:** 3s infinite (decorative elements)
- **Gentle Float:** 6s infinite (subtle movement)
- **Soft Pulse:** 4s infinite (breathing effect)

### Transitions
- **Default:** 300ms ease
- **Hover Effects:** Transform, shadow, colors

---

## 🖱️ Interactive Elements

### Button Styles

**Primary Button (btn-primary):**
- Background: Gold gradient
- Text: Ivory white
- Hover: Darker gold, lift up, shadow

**Secondary Button (btn-secondary):**
- Background: Dusty rose
- Text: Deep plum
- Hover: Muted sage, lift up, shadow

### Card Hover Effects
- Transform up by 2-5px
- Increase shadow
- Scale image slightly (1.1x)
- Change text color to gold

### Link Hover Effects
- Color changes to gold-start
- Smooth transition (300ms)

### Form Elements
- Focus: Gold ring
- Border color change
- Smooth transitions

---

## 📱 Responsive Design

### Breakpoints
- **Mobile:** < 768px
- **Tablet:** 768px - 1024px
- **Desktop:** > 1024px

### Mobile Optimizations
- Navigation: Hamburger menu
- Grid: Single column
- Text sizes: Reduced headings
- Spacing: Reduced padding
- Images: Responsive sizes
- Touch targets: Larger buttons

---

## ⚡ Performance

### Optimization Strategies
- Lazy loading for below-fold sections
- Next.js Image optimization
- Dynamic imports (code splitting)
- CSS animations (when possible)
- Framer Motion for complex animations

### Loading Priority
1. Header + Hero (immediate)
2. About section (on scroll)
3. Remaining sections (progressive)

---

## ♿ Accessibility

### Features
- ARIA labels on all interactive elements
- Visible focus states
- Semantic HTML structure
- Proper heading hierarchy
- Descriptive alt text for images
- Keyboard navigation support
- Screen reader friendly

---

## 🔍 SEO

**Title:** RTistic - Premium Paper Craft Gifting Agency | Handmade Creations

**Description:** RTistic is a premium paper craft gifting agency specializing in handmade creations. We craft beautiful, personalized paper gifts for all occasions. Based in India, serving clients worldwide.

**Keywords:** paper craft, handmade gifts, personalized gifts, Indian crafts, wedding gifts, corporate gifts, paper art, custom designs

**OG Image:** /images/logo.jpeg  
**Theme Color:** #2C0F24

---

## 📊 Key Statistics

- **Total Sections:** 9
- **Portfolio Items:** 9
- **Services:** 4
- **Testimonials:** 4
- **FAQs:** 10
- **Color Palette:** 8 colors + 2 gradients
- **Fonts:** 2 families
- **CTAs:** 15+ throughout page

---

## 🎯 Call-to-Actions

### Primary CTAs
1. "Explore Our Work" (Hero)
2. "Get WhatsApp Quote" (Hero)
3. "Start Your Project" (Portfolio)
4. "Get Quote" (Services - 4x)
5. "Get Free Quote" (Multiple sections)
6. "Send Message" (Contact form)
7. "WhatsApp Us" (FAQ)

### Secondary CTAs
- "View Portfolio" (Multiple sections)
- Portfolio item CTAs (9x)
- Social media links (Multiple)

---

## 📞 Contact Information

- **Email:** hello@rtistic.com
- **Phone:** +91 98765 43210
- **WhatsApp:** https://wa.me/919876543210
- **Location:** Mumbai, Maharashtra, India
- **Hours:** Mon - Sat: 9AM - 7PM

---

## 🔗 Social Media

- **Instagram:** @rtistic
- **Facebook:** RTistic
- **Pinterest:** RTistic
- **WhatsApp:** +91 98765 43210

---

*Last Updated: October 10, 2025*  
*For detailed JSON structure, see: [DESIGN_SYSTEM.json](./DESIGN_SYSTEM.json)*

