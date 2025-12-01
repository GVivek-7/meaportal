# MEA Portal Website

A modern, responsive website for MEA Portal - a premium fragrance manufacturing and distribution company based in Dubai.

## Features

- **Hero Section**: Full-screen video background with animated ticker
- **Brand Partners**: Interactive curtain reveal effect with brand showcase
- **Geographical Scope**: Interactive location grid with mouse parallax effects
- **Contact Form**: Clean, modern contact form with validation
- **Brand Carousel**: Infinite scrolling brand logos across all pages
- **Responsive Design**: Fully responsive across all devices

## Pages

- `index.html` - Homepage with hero, brand partners, geographical scope, and contact sections
- `who-we-are.html` - About page with company information and founder details
- `brand-partners.html` - Dedicated brand partners showcase page
- `geographical-scope.html` - Interactive map of operational regions
- `contact.html` - Contact form and company information

## Technologies Used

- HTML5
- CSS3 (with CSS Grid and Flexbox)
- Vanilla JavaScript
- Responsive Design
- CSS Animations

## File Structure

```
meaportal/
├── index.html
├── who-we-are.html
├── brand-partners.html
├── geographical-scope.html
├── contact.html
├── styles.css
├── script.js
├── assets/
│   ├── brands/          # Brand product images
│   ├── clientlogos/     # Brand logos for carousel
│   ├── homescent_images/# Geographical location images
│   └── images/          # General website images
└── README.md
```

## Setup

1. Clone the repository:
```bash
git clone https://github.com/GVivek-7/meaportal.git
cd meaportal
```

2. Open `index.html` in your browser or use a local server:
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve
```

3. To add your video background, replace `your-video.mp4` in `index.html` with your video file path.

## Customization

### Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --primary-color: #1a1a1a;
    --secondary-color: #d4a574;
    --text-color: #333;
    --light-bg: #f8f9fa;
    --white: #ffffff;
}
```

### Brand Logos
Replace images in `assets/clientlogos/` (numbered 1-9) with your brand logos.

### Contact Information
Update contact details in the footer and contact page:
- Address: Maydan, Dubai, UAE
- Email: info@meaportal.com
- Phone: +971 506034578

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2025 Mea Portal. All rights reserved.

## Credits

Powered by Akwad
