# Custom Card Artwork Asset Folder

Welcome! You can place all your custom PNG, JPG, or SVG card artwork illustrations in this directory (`/public/images/`). Every file placed here is automatically served as a static asset from the root level of your website.

## How to Customize any Digital Card with a PNG

1. **Upload your PNG** (for example, `my_custom_card.png`) into this folder: `/public/images/my_custom_card.png`
2. **Assign the image** to your card inside `/src/data/portfolioData.ts` by adding the `imageUrl` property:

```typescript
{
  id: "work-ppic",
  title: "PPIC Staff",
  subtitle: "Pratama Abadi Industri",
  category: "work",
  // ... other properties
  imageUrl: "/images/my_custom_card.png", // <--- Add this line!
}
```

The application will automatically detect the presence of `imageUrl` and replace the abstract procedural SVG artwork with your pristine high-fidelity PNG illustration, including gorgeous interactive parallax tilts, diagonal holographic flare sweeping animations, and card sheen overlays!

## Pre-Setup Card Images

We have created the following mappings so you can easily drop in replacement files:
- `/images/self_background.png` -> Default theme profile cover card (assigned to Section background menu)
- `/images/work_ppic.png`
- `/images/work_supervisor.png`
- `/images/cert_english.png`
- `/images/achieve_material.png`
- `/images/achieve_automation.png`
- `/images/achieve_awards.png`
