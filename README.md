# Pizza House Delight - Web Application

A modern, responsive Next.js web application for a pizza restaurant featuring a beautiful hero slider, story section, and custom branding.

## Features

- **Custom Logo Component**: Layered text effect with hover animation
- **Hero Slider**: Automatic rotating image carousel with navigation
- **Story Section**: Engaging content about the restaurant's history
- **Multiple Pages**: Home, Menu, About, Contact, and Order Online pages
- **Shopping Cart**: Functional cart system for online ordering
- **Responsive Navigation**: Easy navigation between pages with Next.js routing
- **Responsive Design**: Mobile-friendly layout using Tailwind CSS
- **Custom Color Scheme**: Brand colors integrated throughout
- **Google Fonts**: Lilita One font for distinctive branding

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Images**: Next.js Image optimization
- **Fonts**: Google Fonts (Lilita One)

## Color Palette

- **Accent Red**: #CD291E - Primary accent color
- **Accent Yellow**: #FDB912 - Secondary accent color
- **Light White**: #FFF9EE - Background color
- **Custom Grey**: #231F20 - Text and dark elements
- **Dark Green**: #316131 - Additional accent color

## Getting Started

### Prerequisites

- Node.js 18.0 or later
- npm or yarn package manager

### Installation

1. Clone the repository or navigate to the project directory:
   ```bash
   cd c:\Sources\WebAppAI
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
WebAppAI/
├── app/
│   ├── about/
│   │   └── page.tsx       # About page
│   ├── contact/
│   │   └── page.tsx       # Contact page with form
│   ├── menu/
│   │   └── page.tsx       # Menu page
│   ├── order/
│   │   └── page.tsx       # Online ordering page with cart
│   ├── globals.css        # Global styles and CSS variables
│   ├── layout.tsx         # Root layout component
│   └── page.tsx           # Home page
├── components/
│   ├── Logo.tsx           # Custom layered logo component
│   ├── HeroSlider.tsx     # Hero image slider
│   └── StorySection.tsx   # About/story section
├── next.config.js         # Next.js configuration
├── tailwind.config.ts     # Tailwind CSS configuration
├── tsconfig.json          # TypeScript configuration
└── package.json           # Project dependencies
```

## Components

### Logo Component
- Distinctive three-word layered text design
- Yellow background with rounded corners
- Hover scale animation
- Uses Lilita One font

### Hero Slider
- Automatic image rotation (5-second intervals)
- Manual navigation with arrows
- Dot indicators
- Smooth fade transitions

### Story Section
- Image and content layout
- Call-to-action buttons
- Responsive grid design

## Customization

### Changing Colors
Edit `tailwind.config.ts` to modify the color scheme:
```typescript
colors: {
  "accent-red": "#CD291E",
  "accent-yellow": "#FDB912",
  // ... more colors
}
```

### Updating Images
Replace image URLs in the respective components:
- Hero images: `components/HeroSlider.tsx`
- Story image: `components/StorySection.tsx`

### Modifying Logo Text
Edit the text in `components/Logo.tsx` to change the logo wording.

## License

This project is private and proprietary.

## Support

For support or questions, contact the development team.
