# Tattoo Studio Website

A minimal, elegant tattoo studio website built with React, TypeScript, Tailwind CSS, and shadcn/ui components.

## Project Structure

```
src/
├── components/
│   ├── ui/                          # Shared UI components (shadcn + custom)
│   │   ├── paper-design-shader-background.tsx  # Shader gradient component
│   │   └── [other shadcn components]
│   ├── Navbar.tsx                   # Site navigation
│   └── Footer.tsx                   # Site footer
├── pages/
│   ├── Index.tsx                    # Landing page with shader background
│   ├── Portfolio.tsx                # Gallery with filters
│   ├── Contact.tsx                  # Contact form
│   ├── About.tsx                    # About the studio
│   ├── Services.tsx                 # Services & pricing
│   └── NotFound.tsx                 # 404 page
├── lib/
│   ├── config.ts                    # Studio configuration
│   └── utils.ts                     # Utility functions
├── index.css                        # Global styles & design tokens
└── App.tsx                          # Main app with routing
```

## Design System

All colors are defined in `src/index.css` using HSL values derived from the shader gradient:

- **Primary**: Orange (#FF6B35) - Main brand color
- **Secondary**: Yellow (#FFD23F) - Accent color
- **Accent**: Pink/Red (#EC4067) - Highlight color
- **Background**: Black - Main background

The design uses the **Cormorant Garamond** font for headings and hero text, creating an elegant, tattoo-studio aesthetic.

## Customization

### Change Studio Information

Edit `src/lib/config.ts` to update:
- Studio name
- Contact information (phone, email, address)
- WhatsApp number
- Social media links
- Google Maps embed URL

### Change Shader Colors

Edit `src/components/ui/paper-design-shader-background.tsx`:

```tsx
colors={["hsl(14, 100%, 57%)", "hsl(45, 100%, 51%)", "hsl(340, 82%, 52%)"]}
```

Then update the design tokens in `src/index.css` to match:

```css
--primary: 14 100% 57%;    /* First color */
--secondary: 45 100% 51%;  /* Second color */
--accent: 340 82% 52%;     /* Third color */
```

### Replace Placeholder Images

1. **Portfolio Gallery**: Replace Unsplash URLs in `src/pages/Portfolio.tsx`
2. **Team Photos**: Update artist images in the Portfolio page
3. All images use lazy loading for performance

### Add/Remove Navigation Links

Edit the `navLinks` array in `src/components/Navbar.tsx` and add corresponding routes in `src/App.tsx`.

## Why `/components/ui`?

This project follows the shadcn/ui convention of placing all shared UI primitives in `/components/ui`. This:
- Keeps the design system centralized
- Makes it easy to find and update components
- Aligns with shadcn/ui best practices
- Provides a single source of truth for styling

## Features

- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Shader gradient hero background (landing page only)
- ✅ Multi-page routing
- ✅ Portfolio gallery with category filters
- ✅ Contact form with WhatsApp integration
- ✅ Google Maps integration
- ✅ Accessible HTML with semantic tags
- ✅ Dark theme throughout
- ✅ Lucide React icons

## Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

## Technologies

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI components
- **React Router** - Routing
- **@paper-design/shaders-react** - Shader gradient component
- **Lucide React** - Icons

## Development Notes

- The shader component requires the `@paper-design/shaders-react` package
- All colors must use HSL format in the design system
- The navbar transitions from transparent to solid on scroll
- Portfolio images are placeholders - replace with your own
- Contact form currently shows success toast - integrate with backend as needed

## License

Private project for Studio Name.
