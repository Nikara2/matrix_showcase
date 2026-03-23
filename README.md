# Matrix - React Application

Modern React application for the Matrix Software Engineering Club.

## 🚀 Features

- ✅ **React 18** with Vite for fast development
- ✅ **Responsive Design** - Works on all devices (desktop, tablet, mobile)
- ✅ **Custom Hooks** - useMobileMenu, useInfiniteScroll, useScrollAnimation
- ✅ **CSS Modules** - Scoped styling for components
- ✅ **Smooth Animations** - Infinite scroll carousels, scroll-based animations
- ✅ **Hash Navigation** - Smooth scrolling to sections
- ✅ **Mobile Menu** - Responsive hamburger menu with overlay

## 📁 Project Structure

```
src/
├── components/
│   ├── layout/          # Header, Footer
│   ├── sections/        # HeroSection, CoreUnitSection, etc.
│   └── common/          # Reusable components
├── hooks/               # Custom React hooks
├── data/                # Static data (members, constants)
├── styles/              # Global styles (variables, typography, global)
└── assets/              # Images and fonts (moved to public/)
```

## 🛠️ Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🌐 Available Scripts

- `npm run dev` - Start development server at http://localhost:5173
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📦 Key Dependencies

- **react** ^19.0.0
- **react-dom** ^19.0.0
- **react-router-dom** ^7.1.3
- **vite** ^7.3.1

## 🎨 Features Implemented

### Components
- **Header** - Logo, navigation, mobile menu
- **HeroSection** - Main hero with CTA
- **CoreUnitSection** - Team members grid
- **TopMatrixiansSection** - Infinite scroll carousels
- **LatestDeploymentsSection** - Projects section
- **BoxAnimationSection** - Scroll-based image transitions
- **Footer** - Vision, stats, copyright

### Custom Hooks
- **useMobileMenu** - Hamburger menu logic with escape key support
- **useInfiniteScroll** - Seamless infinite carousel
- **useScrollAnimation** - Scroll-based opacity transitions

### Responsive Breakpoints
- Desktop: 1280px+
- Tablet: 768px - 1024px
- Mobile: < 768px
- Small Mobile: < 480px

## 🎯 Performance Optimizations

- CSS Modules for scoped styling
- requestAnimationFrame for smooth animations
- will-change CSS for better performance
- Lazy image loading ready
- No external animation libraries (lightweight)

## 📝 Notes

- All images are in the `/public/img` folder
- Fonts are in the `/public/font` folder
- Global typography classes are in `styles/typography.css`
- Color variables are in `styles/variables.css`

## 🔗 Navigation

The app uses hash-based navigation with smooth scrolling:
- #home - Hero section
- #members - Core Unit section
- #projects - Latest Deployments
- #about - Footer/About section

## 🎨 Typography Classes

Global classes available throughout the app:
- `.titre` - Main titles (Orbitron 64px)
- `.regular_12/14/16/20/24/48` - Body text (Orbit)
- `.semi_blod_16/20/32/64` - Bold text (Orbitron)

## 🌈 Color Palette

- **Background**: #2D2C31
- **Primary**: #BDF400
- **White**: #ffffff
- **Black**: #000000

## 📱 Testing

1. Start dev server: `npm run dev`
2. Open http://localhost:5173
3. Test features:
   - ✅ Mobile menu opens/closes
   - ✅ Navigation scrolls smoothly
   - ✅ Infinite carousels scroll seamlessly
   - ✅ Box animation transitions on scroll
   - ✅ Responsive on all breakpoints

## 🚀 Deployment

The app is ready for deployment to:
- **Vercel** (recommended)
- **Netlify**
- **GitHub Pages**

Simply run `npm run build` and deploy the `dist/` folder.

## 📄 License

© 2026 Matrix. All rights reserved.
