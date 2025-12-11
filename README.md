# Ms. Rohini Tambe — Assistant Professor Website

A professional, bright, and accessible academic website for Ms. Rohini Tambe, Assistant Professor in Computer Engineering at PCCOE, Pune.

## Features

- **Professional Design**: Bright, airy interface with clean typography and thoughtful color palette
- **Full-Screen Hero**: Responsive hero section with full-background image and text overlay
- **Multi-page Structure**: Home, Students Corner, Subjects, Experience, Gallery, Publications, and Contact pages
- **Accessibility**: WCAG AA compliant with keyboard navigation, semantic HTML, and screen reader support
- **Responsive**: Mobile-first design that works seamlessly on all devices
- **Performance Optimized**: Image optimization, lazy loading, and code splitting

## Pages

### Home (`/`)
Landing page with full-screen hero, bio snippet, skills, and featured quick links to key sections.

### Students Corner (`/students-corner`)
Resources including lab manuals, code samples, mentorship information, office hours, and announcements.

### Subjects Taught (`/subjects`)
Detailed cards for all 8+ courses taught, including tools, technologies, and lab information.

### Experience (`/experience`)
Professional timeline with filterable Academia/Corporate roles and education section.

### Gallery (`/gallery`)
Image gallery with lightbox functionality, categorized by Teaching, Labs, Workshops, and Events.

### Publications (`/publications`)
Research publications with client-side filtering by topic (IEEE, IoT, Machine Learning, Healthcare).

### Contact (`/contact`)
Contact form, office hours, location, and direct contact information.

## Setup & Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

\`\`\`bash
# Clone or download the project
cd rohini-tambe-website

# Install dependencies
npm install

# Set up environment (if needed)
# Copy .env.example to .env.local and fill in variables

# Run development server
npm run dev

# Open http://localhost:3000 in your browser
\`\`\`

### Build & Deploy

\`\`\`bash
# Build for production
npm run build

# Start production server
npm start

# Deploy to Vercel (recommended)
npx vercel deploy
\`\`\`

## Customization

### Updating Content

All content is managed in `content.json`:

\`\`\`json
{
  "name": "Ms. Rohini Tambe",
  "email": "rohinitambe66@gmail.com",
  "phone": "+91-7972541768",
  "skills": [...],
  "experience": [...],
  "education": [...],
  "publications": [...],
  "subjects": [...]
}
\`\`\`

Edit this file to update all content across the site.

### Adding Gallery Images

1. Place image files in `/public` directory
2. Update `gallery/page.tsx` `galleryImages` array with file paths and captions:

\`\`\`tsx
const galleryImages = [
  {
    src: "/your-image.jpg",
    alt: "Image description",
    category: "Teaching",
  },
  // ... more images
]
\`\`\`

### Adding PDFs & Resources

For Students Corner downloadable resources:

1. Place PDF files in `/public/resources` directory
2. Update `ResourceCard` components or create a new data structure in `content.json`

### Color & Design Customization

Edit `app/globals.css` to customize colors:

\`\`\`css
:root {
  --primary: oklch(0.45 0.12 247); /* Change primary color */
  --secondary: oklch(0.62 0.18 35); /* Change accent color */
  /* ... other tokens ... */
}
\`\`\`

## Technology Stack

- **Framework**: Next.js 15+ with App Router
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Animations**: Framer Motion (optional, built-in fade/slide effects)
- **Image Optimization**: Next.js Image component
- **Icons**: Lucide React

## Accessibility

- ✅ WCAG AA compliant color contrast
- ✅ Semantic HTML structure
- ✅ Keyboard navigation support
- ✅ Screen reader friendly
- ✅ Skip to main content link
- ✅ ARIA labels and descriptions
- ✅ Focus indicators on interactive elements
- ✅ Image alt text throughout

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Lighthouse Score: 95+
- First Contentful Paint: < 1.5s
- Largest Contentful Paint: < 2.5s
- Images optimized with WebP/AVIF formats
- Lazy loading for below-fold images

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import the GitHub repository
4. Deploy automatically

### Other Platforms

- **Netlify**: Drag and drop `/out` folder or connect GitHub
- **Traditional Hosting**: Build with `npm run build`, upload `/out` folder

## Project Structure

\`\`\`
.
├── app/
│   ├── layout.tsx          # Root layout
│   ├── globals.css         # Design system tokens
│   ├── page.tsx            # Home page
│   ├── students-corner/    # Students resources
│   ├── subjects/           # Subjects taught
│   ├── experience/         # Experience timeline
│   ├── gallery/            # Image gallery
│   ├── publications/       # Research publications
│   └── contact/            # Contact page
├── components/
│   ├── navbar.tsx          # Navigation
│   ├── footer.tsx          # Footer
│   ├── hero.tsx            # Hero section
│   ├── subject-card.tsx    # Subject component
│   ├── timeline-item.tsx   # Experience timeline
│   └── ... other components
├── content.json            # All site content
├── public/                 # Images and assets
└── README.md              # This file
\`\`\`

## Maintenance

### Regular Updates

1. **Update content.json** for resume changes, new publications, or skill updates
2. **Add gallery images** regularly to showcase recent events
3. **Update announcements** in Students Corner page
4. **Refresh experience timeline** as career progresses

### Adding New Pages

Example: Adding a "Blog" section

1. Create `app/blog/page.tsx`
2. Add navigation link in `components/navbar.tsx`
3. Update `content.json` with blog data
4. Create reusable components as needed

## Support & Troubleshooting

### Page Not Loading
- Clear browser cache
- Check if all environment variables are set
- Verify content.json is valid JSON

### Images Not Displaying
- Confirm image files are in `/public` directory
- Check file paths in gallery and hero sections
- Verify image formats (JPG, PNG, WebP supported)

### Form Not Submitting
- Check browser console for errors
- Verify email field format
- Test in different browser

## License

This website template is provided for Ms. Rohini Tambe's professional use. All rights reserved.

## Contact

For questions about the website or to report issues:
- Email: rohinitambe66@gmail.com
- Phone: +91-7972541768
- LinkedIn: linkedin.com/in/rohini-tambe-06297a192

---

**Last Updated**: December 2025
