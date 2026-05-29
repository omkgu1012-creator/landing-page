# Development Guide

## Getting Started

This project is vanilla HTML, CSS, and JavaScript - no build tools needed!

## Development Tips

### Local Development Server

For best results during development, use a local web server:

```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Node.js (http-server)
npx http-server

# PHP
php -S localhost:8000
```

Then open http://localhost:8000 in your browser.

## File Organization

### index.html
Main HTML file containing:
- Navigation bar
- Hero section
- Features grid
- Services section
- Team section
- CTA section
- Footer
- Contact modal

### styles/main.css
Primary stylesheet with:
- CSS variables for colors
- Component styles
- Layout and grid
- Responsive design breakpoints
- Interactive states

### styles/animations.css
Animation definitions:
- Keyframe animations
- Animation classes
- Timing functions
- Stagger patterns

### js/main.js
Core functionality:
- Navigation menu toggle
- Modal management
- Form handling
- Scroll animations
- Event listeners
- Interactive effects

### js/animations.js
Advanced animations:
- Parallax effects
- Type writer effect
- Glitch animation
- Scroll reveal
- Cursor effects
- Particle system

## CSS Variables

All colors are defined as CSS variables for easy theming:

```css
:root {
    --primary-color: #00ff41;      /* Main accent color */
    --secondary-color: #0066ff;    /* Secondary accent */
    --accent-color: #ff00ff;       /* Tertiary accent */
    --dark-bg: #0a0a0a;            /* Main background */
    --darker-bg: #000000;          /* Header/footer bg */
    --text-primary: #ffffff;       /* Main text */
    --text-secondary: #b0b0b0;     /* Secondary text */
    --border-color: #333333;       /* Borders */
}
```

## Adding New Sections

### HTML Structure
```html
<section class="new-section" id="new-section">
    <h2 class="section-title">Section Title</h2>
    <div class="container">
        <!-- Content -->
    </div>
</section>
```

### CSS Pattern
```css
.new-section {
    padding: 5rem 2rem;
    max-width: 1400px;
    margin: 0 auto;
}

@media (max-width: 768px) {
    .new-section {
        padding: 3rem 1rem;
    }
}
```

## Adding New Animations

### Define Keyframes
```css
@keyframes myAnimation {
    0% {
        opacity: 0;
    }
    100% {
        opacity: 1;
    }
}
```

### Create Animation Class
```css
.animate-my-animation {
    animation: myAnimation 0.6s ease-out;
}
```

### Apply to Elements
```html
<div class="animate-my-animation">Content</div>
```

## JavaScript Best Practices

### Query Selectors
```javascript
// Single element
const element = document.querySelector('.class');

// Multiple elements
const elements = document.querySelectorAll('.class');
```

### Event Listeners
```javascript
element.addEventListener('click', (e) => {
    e.preventDefault();
    // Handle event
});
```

### Intersection Observer (for scroll animations)
```javascript
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

observer.observe(element);
```

## Performance Optimization

### CSS Optimization
- Use CSS variables for repeated values
- Minimize repaints with hardware-accelerated properties
- Use transform and opacity for animations
- Avoid expensive properties like box-shadow on many elements

### JavaScript Optimization
- Cache DOM queries
- Use event delegation for multiple elements
- Debounce scroll events
- Minimize reflows and repaints

### Responsive Design
- Mobile-first approach
- Use clamp() for responsive sizing
- Test on multiple devices
- Use flexbox and grid for layouts

## Testing

### Browser Testing
- Chrome DevTools for debugging
- Mobile device emulation
- Lighthouse for performance audit
- Wave or Axe for accessibility testing

### Responsive Testing
```css
/* Test different breakpoints */
@media (max-width: 1200px) { }
@media (max-width: 768px) { }
@media (max-width: 480px) { }
```

## Deployment

### GitHub Pages
1. Push to GitHub
2. Enable GitHub Pages in repository settings
3. Select main branch as source
4. Access at https://username.github.io/landing-page

### Static Hosting
- Netlify
- Vercel
- Firebase Hosting
- AWS S3
- Cloudflare Pages

## Troubleshooting

### Animations not working
- Check browser support for CSS animations
- Verify keyframe names match animation property
- Use vendor prefixes if needed

### Layout issues
- Check responsive breakpoints
- Verify max-width containers
- Test on mobile devices

### JavaScript errors
- Check browser console for errors
- Verify all DOM elements exist before querying
- Use try-catch for error handling

## Resources

- [MDN Web Docs](https://developer.mozilla.org/)
- [CSS Tricks](https://css-tricks.com/)
- [JavaScript.info](https://javascript.info/)
- [Codepen](https://codepen.io/) for inspiration

---

Happy coding! 🚀
