# Dracara Design System

A comprehensive design system for creating beautiful, modern web experiences with a focus on premium aesthetics and smooth animations.

---

## 📋 Table of Contents

1. [Typography](#typography)
2. [Color System](#color-system)
3. [Spacing & Layout](#spacing--layout)
4. [Components](#components)
5. [Animations](#animations)
6. [Shadows & Effects](#shadows--effects)
7. [Best Practices](#best-practices)

---

## 🔤 Typography

### Font Family
```css
font-family: 'Outfit', sans-serif;
```

**Import:**
```css
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap');
```

### Font Weights
- **Light:** 300
- **Regular:** 400
- **Medium:** 500
- **Semibold:** 600
- **Bold:** 700

### Typography Scale
```css
/* Hero Headings */
.text-hero {
  font-size: 5rem; /* 80px */
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: -0.02em;
}

@media (min-width: 768px) {
  .text-hero {
    font-size: 7rem; /* 112px */
  }
}

@media (min-width: 1024px) {
  .text-hero {
    font-size: 8rem; /* 128px */
  }
}

/* Section Headings */
.text-section {
  font-size: 2xl; /* 24px */
  font-weight: 600;
  line-height: 1.2;
}

/* Body Text */
.text-body {
  font-size: 1rem; /* 16px */
  line-height: 1.6;
}

.text-body-lg {
  font-size: 1.125rem; /* 18px */
  line-height: 1.6;
}

/* Small Text */
.text-small {
  font-size: 0.875rem; /* 14px */
  line-height: 1.5;
}

.text-xs {
  font-size: 0.75rem; /* 12px */
  line-height: 1.4;
}
```

---

## 🎨 Color System

### Light Mode Colors

#### Primary Colors
```css
--background: 0 0% 100%;           /* Pure white */
--foreground: 0 0% 8%;             /* Near black */
--primary: 0 0% 8%;                /* Near black */
--primary-foreground: 0 0% 100%;   /* White */
```

#### Secondary Colors
```css
--secondary: 20 30% 96%;           /* Warm off-white */
--secondary-foreground: 0 0% 8%;   /* Near black */
```

#### Accent Colors
```css
--accent: 340 60% 65%;             /* Pink/Rose */
--accent-foreground: 0 0% 100%;    /* White */
```

#### Muted Colors
```css
--muted: 20 20% 95%;               /* Light warm gray */
--muted-foreground: 0 0% 45%;      /* Medium gray */
```

#### UI Elements
```css
--card: 0 0% 100%;                 /* White */
--card-foreground: 0 0% 8%;        /* Near black */
--border: 20 20% 90%;              /* Light gray */
--input: 20 20% 90%;               /* Light gray */
--ring: 340 60% 65%;               /* Pink/Rose (focus ring) */
```

#### Destructive
```css
--destructive: 0 84.2% 60.2%;      /* Red */
--destructive-foreground: 0 0% 100%; /* White */
```

### Dark Mode Colors

#### Primary Colors
```css
--background: 0 0% 5%;             /* Near black */
--foreground: 0 0% 95%;            /* Off-white */
--primary: 0 0% 95%;               /* Off-white */
--primary-foreground: 0 0% 8%;     /* Near black */
```

#### Secondary Colors
```css
--secondary: 0 0% 12%;             /* Dark gray */
--secondary-foreground: 0 0% 95%;  /* Off-white */
```

#### Accent Colors
```css
--accent: 340 60% 55%;             /* Darker pink/rose */
--accent-foreground: 0 0% 100%;    /* White */
```

#### Muted Colors
```css
--muted: 0 0% 15%;                 /* Dark gray */
--muted-foreground: 0 0% 60%;      /* Medium gray */
```

#### UI Elements
```css
--card: 0 0% 8%;                   /* Very dark gray */
--card-foreground: 0 0% 95%;       /* Off-white */
--border: 0 0% 15%;                /* Dark gray */
--input: 0 0% 15%;                 /* Dark gray */
--ring: 340 60% 55%;               /* Darker pink/rose */
```

### Gradient Colors

#### Light Mode Gradients
```css
--gradient-start: 340 70% 95%;     /* Light pink */
--gradient-mid: 20 60% 95%;        /* Light peach */
--gradient-end: 40 50% 97%;        /* Light yellow */
```

#### Dark Mode Gradients
```css
--gradient-start: 340 30% 10%;     /* Dark pink */
--gradient-mid: 20 20% 8%;         /* Dark peach */
--gradient-end: 40 15% 6%;         /* Dark yellow */
```

### Usage in Tailwind
```jsx
// Using HSL color variables
<div className="bg-background text-foreground">
<div className="bg-accent text-accent-foreground">
<div className="border-border">
```

---

## 📐 Spacing & Layout

### Border Radius
```css
--radius: 1rem; /* 16px */

/* Tailwind utilities */
.rounded-lg: var(--radius)         /* 16px */
.rounded-md: calc(var(--radius) - 2px)  /* 14px */
.rounded-sm: calc(var(--radius) - 4px)  /* 12px */
.rounded-full: 9999px
.rounded-xl: 0.75rem               /* 12px */
.rounded-2xl: 1rem                 /* 16px */
.rounded-3xl: 1.5rem               /* 24px */
```

### Container
```css
.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
}
```

### Common Spacing Patterns
```jsx
// Section padding
<section className="py-20 px-6">

// Card padding
<div className="p-6">

// Component gaps
<div className="flex gap-4">
<div className="space-y-6">
```

---

## 🧩 Components

### Button Variants

#### Default Button
```jsx
<Button variant="default">Click me</Button>
```
- Background: Primary color
- Text: Primary foreground
- Hover: 90% opacity with soft shadow
- Padding: `h-10 px-6 py-2`

#### Hero Button
```jsx
<Button variant="hero">View Work</Button>
```
- Larger size for hero sections
- Padding: `px-8 py-6 text-base`
- Enhanced shadow on hover

#### Subtle Button
```jsx
<Button variant="subtle">Let's Talk</Button>
```
- Semi-transparent secondary background
- Border with 50% opacity
- Subtle hover effect

#### Outline Button
```jsx
<Button variant="outline">See more</Button>
```
- Transparent background
- Border with input color
- Hover: Accent background

#### Ghost Button
```jsx
<Button variant="ghost">Menu</Button>
```
- No background
- Hover: Accent background

#### Destructive Button
```jsx
<Button variant="destructive">Delete</Button>
```
- Red background
- White text

### Button Sizes
```jsx
<Button size="sm">Small</Button>
<Button size="default">Default</Button>
<Button size="lg">Large</Button>
<Button size="icon"><Icon /></Button>
```

### Card Component

#### Basic Card
```jsx
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Description</CardDescription>
  </CardHeader>
  <CardContent>
    Content goes here
  </CardContent>
  <CardFooter>
    Footer content
  </CardFooter>
</Card>
```

#### Project Card Pattern
```jsx
<div className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
  {/* Image with overlay */}
  <div className="relative h-48 rounded-2xl overflow-hidden mb-4 group">
    <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
    
    {/* Status indicator */}
    <div className="absolute top-4 left-4">
      <div className="bg-white/20 backdrop-blur-md rounded-full p-1">
        <div className="w-2 h-2 bg-white rounded-full"></div>
      </div>
    </div>
    
    {/* Title overlay */}
    <div className="absolute bottom-4 left-4 text-white">
      <div className="text-2xl font-light tracking-wide">Title</div>
      <div className="text-[10px] uppercase tracking-widest opacity-80">SUBTITLE</div>
    </div>
  </div>
  
  {/* Content */}
  <div className="px-2 pb-2">
    <div className="text-sm text-gray-500 mb-2">Tag</div>
    <h3 className="text-xl font-normal text-gray-900 mb-2 leading-snug">Headline</h3>
    <p className="text-sm text-gray-600 mb-6 leading-relaxed line-clamp-3">Description</p>
  </div>
</div>
```

### Badge Component

```jsx
<Badge variant="default">Default</Badge>
<Badge variant="secondary">Secondary</Badge>
<Badge variant="destructive">Destructive</Badge>
<Badge variant="outline">Outline</Badge>
```

### Avatar Component

```jsx
<Avatar className="w-6 h-6">
  <AvatarImage src="/avatar.jpg" alt="User" />
  <AvatarFallback>UN</AvatarFallback>
</Avatar>
```

---

## ✨ Animations

### Keyframe Animations

#### Fade Up
```css
@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Usage */
.animate-fade-up {
  animation: fadeUp 0.8s ease-out forwards;
}
```

#### Fade In
```css
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.animate-fade-in {
  animation: fadeIn 0.6s ease-out forwards;
}
```

#### Fade Out
```css
@keyframes fadeOut {
  from { opacity: 1; }
  to { opacity: 0; }
}

.animate-fade-out {
  animation: fadeOut 0.5s ease-out forwards;
}
```

#### Slide In
```css
@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.animate-slide-in {
  animation: slideIn 0.5s ease-out forwards;
}
```

#### Gradient Move
```css
@keyframes gradient-move {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

.gradient-bg {
  background: linear-gradient(-45deg,
    hsl(var(--gradient-start)),
    hsl(var(--gradient-mid)),
    hsl(var(--gradient-end)),
    hsl(var(--gradient-start)));
  background-size: 400% 400%;
  animation: gradient-move 15s ease infinite;
}
```

#### Blob Animation
```css
@keyframes blob {
  0% { transform: translate(0px, 0px) scale(1); }
  33% { transform: translate(50px, -50px) scale(1.2); }
  66% { transform: translate(-30px, 30px) scale(0.8); }
  100% { transform: translate(0px, 0px) scale(1); }
}

.animate-blob {
  animation: blob 4s infinite;
}
```

#### Bounce High
```css
@keyframes bounce-high {
  0%, 100% {
    transform: translateY(-20px);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  50% {
    transform: translateY(0);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
}

.animate-bounce-high {
  animation: bounce-high 1.5s infinite;
}
```

#### Spin Land (Card Entry)
```css
@keyframes spinLand {
  0% {
    transform: rotateY(360deg) scale(0.3);
    opacity: 0;
  }
  50% {
    transform: rotateY(0deg) scale(1);
    opacity: 1;
  }
  100% {
    transform: rotateY(0deg) scale(1);
    opacity: 1;
  }
}
```

### Animation Delays

```css
.delay-100 { animation-delay: 100ms; }
.delay-200 { animation-delay: 200ms; }
.delay-300 { animation-delay: 300ms; }
.delay-400 { animation-delay: 400ms; }
.delay-500 { animation-delay: 500ms; }
.animation-delay-2000 { animation-delay: 2s; }
.animation-delay-4000 { animation-delay: 4s; }
.animation-delay-6000 { animation-delay: 6s; }
```

### Staggered Animation Pattern

```jsx
// Stagger animations with inline delays
<div className="animate-fade-up opacity-0" style={{ animationDelay: '100ms' }}>
  First element
</div>
<div className="animate-fade-up opacity-0" style={{ animationDelay: '200ms' }}>
  Second element
</div>
<div className="animate-fade-up opacity-0" style={{ animationDelay: '300ms' }}>
  Third element
</div>
```

### Transition Classes

```css
/* Standard transitions */
.transition-all { transition: all 0.3s ease; }
.transition-colors { transition: color, background-color 0.3s ease; }
.transition-transform { transition: transform 0.3s ease; }
.transition-shadow { transition: box-shadow 0.3s ease; }

/* Duration variants */
.duration-300 { transition-duration: 300ms; }
.duration-500 { transition-duration: 500ms; }
```

---

## 🌟 Shadows & Effects

### Shadow Utilities

```css
/* Custom shadows */
--shadow-soft: 0 4px 60px -10px hsl(340 60% 65% / 0.15);
--shadow-card: 0 2px 30px -10px hsl(0 0% 0% / 0.08);

/* Usage */
.shadow-soft { box-shadow: var(--shadow-soft); }
.shadow-card { box-shadow: var(--shadow-card); }
```

### Gradient Utilities

#### Radial Gradient
```css
.gradient-radial {
  background: radial-gradient(
    ellipse 80% 60% at 50% 0%,
    hsl(340 70% 92% / 0.6) 0%,
    hsl(20 60% 95% / 0.3) 40%,
    transparent 70%
  );
}
```

#### Text Gradient
```css
.text-gradient {
  background: linear-gradient(
    135deg,
    hsl(var(--foreground)) 0%,
    hsl(var(--muted-foreground)) 100%
  );
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
```

### Backdrop Effects

```css
/* Glassmorphism */
.backdrop-blur-md {
  backdrop-filter: blur(12px);
}

.bg-white\/20 {
  background-color: rgb(255 255 255 / 0.2);
}

/* Usage */
<div className="bg-white/20 backdrop-blur-md">
  Glassmorphic element
</div>
```

---

## 🎯 Best Practices

### 1. **Smooth Scrolling**
```css
html {
  scroll-behavior: smooth;
}
```

### 2. **Antialiasing**
```css
body {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
```

### 3. **Hover States**
Always include hover states for interactive elements:
```jsx
<div className="hover:shadow-md transition-shadow">
<button className="hover:bg-primary/90 transition-colors">
```

### 4. **Focus States**
Ensure keyboard navigation is visible:
```css
.focus-visible:outline-none
.focus-visible:ring-2
.focus-visible:ring-ring
.focus-visible:ring-offset-2
```

### 5. **Responsive Design**
Use mobile-first approach:
```jsx
<h1 className="text-5xl md:text-7xl lg:text-8xl">
<div className="flex flex-col sm:flex-row">
```

### 6. **Performance Optimization**
- Use `will-change` sparingly for animations
- Prefer `transform` and `opacity` for animations
- Use `loading="lazy"` for images
- Implement proper image optimization

### 7. **Accessibility**
```jsx
// Always include alt text
<img src="..." alt="Descriptive text" />

// Use semantic HTML
<nav>, <main>, <section>, <article>

// Proper heading hierarchy
<h1> → <h2> → <h3>
```

### 8. **Color Contrast**
Ensure WCAG AA compliance:
- Normal text: 4.5:1 contrast ratio
- Large text: 3:1 contrast ratio
- Interactive elements: Clear visual indicators

### 9. **Animation Guidelines**
- Keep animations under 500ms for UI feedback
- Use 800ms-1s for entrance animations
- Provide `prefers-reduced-motion` support:
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

### 10. **Component Composition**
Build reusable components:
```jsx
// Good: Composable
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
  </CardHeader>
  <CardContent>Content</CardContent>
</Card>

// Better: With custom styling
<Card className="hover:shadow-lg transition-shadow">
  ...
</Card>
```

---

## 🔧 Utility Classes Reference

### Common Patterns

#### Hero Section
```jsx
<section className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
  <div className="absolute inset-0 gradient-bg opacity-30" />
  <div className="relative z-10 text-center max-w-4xl mx-auto">
    {/* Content */}
  </div>
</section>
```

#### Content Section
```jsx
<section className="py-20 px-6">
  <div className="max-w-6xl mx-auto">
    {/* Content */}
  </div>
</section>
```

#### Grid Layout
```jsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {/* Items */}
</div>
```

#### Flex Layout
```jsx
<div className="flex flex-col sm:flex-row items-center justify-between gap-4">
  {/* Items */}
</div>
```

---

## 📦 Dependencies

### Required Packages
```json
{
  "dependencies": {
    "@radix-ui/react-slot": "^1.0.0",
    "class-variance-authority": "^0.7.0",
    "clsx": "^2.0.0",
    "tailwind-merge": "^2.0.0",
    "tailwindcss-animate": "^1.0.0"
  }
}
```

### Tailwind Configuration
```typescript
// tailwind.config.ts
import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // HSL color variables
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      boxShadow: {
        soft: "var(--shadow-soft)",
        card: "var(--shadow-card)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
```

---

## 🎨 Design Philosophy

### Core Principles

1. **Premium Aesthetics**: Every element should feel polished and intentional
2. **Smooth Interactions**: Animations should enhance, not distract
3. **Consistent Spacing**: Use the spacing scale consistently
4. **Accessible by Default**: Build with accessibility in mind from the start
5. **Performance First**: Optimize for speed and smoothness
6. **Mobile-First**: Design for mobile, enhance for desktop
7. **Dark Mode Ready**: All colors support both light and dark modes

### Visual Hierarchy

1. **Primary Actions**: Use `variant="hero"` or `variant="default"` buttons
2. **Secondary Actions**: Use `variant="subtle"` or `variant="outline"` buttons
3. **Tertiary Actions**: Use `variant="ghost"` buttons
4. **Destructive Actions**: Use `variant="destructive"` buttons

### Spacing Scale

Follow the 4px/8px grid system:
- **xs**: 0.25rem (4px)
- **sm**: 0.5rem (8px)
- **md**: 1rem (16px)
- **lg**: 1.5rem (24px)
- **xl**: 2rem (32px)
- **2xl**: 3rem (48px)
- **3xl**: 4rem (64px)

---

## 📝 Quick Reference

### Color Usage
```jsx
// Backgrounds
bg-background, bg-card, bg-primary, bg-secondary, bg-accent

// Text
text-foreground, text-muted-foreground, text-primary-foreground

// Borders
border-border, border-input

// Focus rings
ring-ring
```

### Common Combinations
```jsx
// Card
<div className="bg-card text-card-foreground rounded-lg border shadow-sm">

// Button
<button className="bg-primary text-primary-foreground rounded-full px-6 py-2 hover:bg-primary/90">

// Input
<input className="border-input bg-background rounded-md px-4 py-2 focus:ring-2 focus:ring-ring">
```

---

## 🚀 Getting Started

1. **Install dependencies**:
```bash
npm install @radix-ui/react-slot class-variance-authority clsx tailwind-merge tailwindcss-animate
```

2. **Copy the CSS variables** from `index.css`

3. **Configure Tailwind** with the extended theme

4. **Import the font**:
```css
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap');
```

5. **Start building** with the components and utilities!

---

## 📚 Additional Resources

- **Tailwind CSS**: https://tailwindcss.com
- **Radix UI**: https://radix-ui.com
- **Google Fonts**: https://fonts.google.com
- **HSL Color Picker**: https://hslpicker.com

---

**Version**: 1.0.0  
**Last Updated**: December 2025  
**Maintained by**: Team Dracara
