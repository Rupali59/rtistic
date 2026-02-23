# RTistic Image Assets

This document catalogs all the AI-generated image assets organized for the RTistic project.

## Directory Structure

```
public/images/
├── themes/          # Themed inspiration images for different occasions
├── textures/        # Paper and background textures
├── kids/            # Children's craft illustrations
├── vintage/         # Vintage and nostalgic themed images
└── samples/         # Print quality samples and demonstrations
```

## Asset Categories

### 🎨 Themes (`/images/themes/`)

Inspirational images for different gifting themes and occasions:

- `autumn-love-1.png` - Romantic autumn-themed design
- `autumn-love-2.png` - Romantic autumn-themed design (variant)
- `leather-craft-1.png` - Leather craft inspiration
- `leather-craft-2.png` - Leather craft inspiration (variant)
- `ocean-gift-1.png` - Ocean/mermaid themed gift concept
- `ocean-gift-2.png` - Ocean/mermaid themed gift concept (variant)
- `ocean-gift-3.png` - Ocean/mermaid themed gift concept (variant)
- `minimalist-design.png` - Minimalist aesthetic design
- `creative-inspiration.png` - General creative inspiration

**Use cases:** Portfolio showcases, theme selection pages, inspiration galleries

---

### 📄 Textures (`/images/textures/`)

High-quality paper and background textures:

- `paper-texture-1.png` - Detailed paper texture
- `aged-paper-texture.png` - Vintage aged paper texture

**Use cases:** Background elements, overlay effects, authenticity enhancement

---

### 👶 Kids (`/images/kids/`)

Children's craft and illustration designs:

- `coloring-pages.png` - Coloring book design
- `cartoon-animal-crayon-1.png` - Cute animal with crayon illustration
- `cartoon-animal-crayon-2.png` - Cute animal with crayon illustration (variant)
- `cartoon-animal-crayon-3.png` - Cute animal with crayon illustration (variant)
- `cartoon-animal-crayon-4.png` - Cute animal with crayon illustration (variant)

**Use cases:** Kids' gifts section, children's party invitations, educational crafts

---

### 📸 Vintage (`/images/vintage/`)

Nostalgic and memory-themed imagery:

- `old-photographs.png` - Vintage photographs composition
- `old-book.png` - Antique book aesthetic
- `vintage-photo-card.png` - Old-style photo card
- `cinematic-memory.png` - Cinematic nostalgic photo

**Use cases:** Memory books, anniversary gifts, heritage preservation, scrapbooking services

---

### 🖨️ Samples (`/images/samples/`)

Print quality demonstrations:

- `colorful-flyers.png` - Stack of colorful A5 flyers on wooden counter
- `print-finish-comparison-1.png` - Glossy vs matte finish comparison
- `print-finish-comparison-2.png` - Glossy vs matte finish comparison (variant)
- `print-finish-comparison-3.png` - Glossy vs matte finish comparison (variant)

**Use cases:** Quality showcase, print options display, services page

---

## Usage Examples

### In React/Next.js Components:

```tsx
import Image from 'next/image';

// Using a theme image
<Image 
  src="/images/themes/autumn-love-1.png" 
  alt="Autumn Love Theme"
  width={800}
  height={600}
/>

// Using as background texture
<div className="bg-cover" style={{ backgroundImage: 'url(/images/textures/aged-paper-texture.png)' }}>
  {/* Content */}
</div>
```

### In CSS:

```css
.paper-background {
  background-image: url('/images/textures/paper-texture-1.png');
  background-size: cover;
}

.vintage-section {
  background-image: url('/images/vintage/old-photographs.png');
  opacity: 0.8;
}
```

## Integration Suggestions

1. **Portfolio Gallery** - Use theme images in the Portfolio component to showcase different style options
2. **Services Page** - Use sample images to demonstrate print quality and finish options
3. **Kids Section** - Create a dedicated children's gifts section using the kids illustrations
4. **Background Elements** - Apply texture images as subtle backgrounds for various sections
5. **Vintage Collection** - Create a memory preservation or heritage section using vintage images

## Image Optimization

All images are in PNG format. Consider:
- Using Next.js Image component for automatic optimization
- Converting large images to WebP format for better performance
- Creating responsive image variants for different screen sizes

## File Sizes

- **Themes**: ~700KB - 2.3MB per image
- **Textures**: ~900KB - 2.5MB per image
- **Kids**: ~1.5MB - 2.4MB per image
- **Vintage**: ~800KB - 2.5MB per image
- **Samples**: ~1.5MB - 2.2MB per image

---

*Last updated: October 10, 2025*

