# 🎬 IMDb Clone - Movie Database

A faithful recreation of IMDb's design built with modern front-end technologies. Features the iconic yellow and black color scheme, clean layout, and user-friendly interface that IMDb is known for.

## ✨ Features

### 🎯 IMDb Design Recreation
- **Yellow & Black Theme**: Iconic IMDb color scheme (#F5C518 yellow, black backgrounds)
- **Clean Header**: IMDb logo, menu, search bar, and user icons
- **Hero Carousel**: Auto-rotating featured movies with backdrop images
- **Star Ratings**: Yellow star icons with /10 rating system
- **Movie Cards**: Poster, title, rating, bookmark, and trailer buttons
- **Responsive Grid**: 2-6 column layouts depending on screen size

### 🎬 Key Sections
- **Featured Today**: Horizontal scrolling featured movies
- **What to Watch**: Tabbed interface (In Theaters, Coming Soon, Top Rated)
- **Coming Soon**: Grid of upcoming releases
- **Browse by Genre**: Genre buttons grid
- **Top News**: News articles with images

### 📱 Pages & Sections

#### Homepage (`/`)
- Full-screen hero carousel with parallax
- Now Playing movies section
- Trending movies with parallax background
- Coming Soon releases
- Newsletter subscription
- Comprehensive footer with links

#### Movie Detail Page (`/movie/[id]`)
- Cinematic hero with poster and full details
- Parallax background with multiple overlay effects
- Interactive tabs: Overview, Cast, Crew
- Animated user score visualization
- Trailer playback simulation
- Related movies recommendations
- Production details

### 🎨 Design System
- **Color Palette**: IMDb Yellow (#F5C518), Black (#000000), Dark Grays (#121212, #1F1F1F, #2F2F2F)
- **Typography**: Roboto font stack with clean, readable weights
- **Spacing**: Consistent padding and gaps following IMDb conventions
- **Borders**: Subtle gray borders (#2F2F2F)
- **Buttons**: Yellow primary buttons, gray secondary buttons

## 🚀 Tech Stack

- **Next.js 15** - React framework with App Router
- **React 18** - UI library with hooks (useState, useEffect)
- **TypeScript** - Full type safety
- **Tailwind CSS 3.4** - Utility-first styling with custom config
- **CSS-in-JS** - Inline styles for dynamic effects
- **SVG Animations** - Custom circular progress indicators

## 🎯 Front-End Techniques

1. **IMDb Color Variables**
   ```css
   --imdb-yellow: #F5C518;
   --imdb-black: #000000;
   --imdb-gray: #1F1F1F;
   ```

2. **Carousel System**
   ```tsx
   setInterval(() => {
     setCurrentSlide((prev) => (prev + 1) % featuredMovies.length);
   }, 5000);
   ```

3. **Hover Effects**
   - Play button overlay on movie cards
   - Yellow bookmark button on hover
   - Scale and opacity transitions

4. **Star Rating System**
   - Yellow star icons (#F5C518)
   - X.X/10 rating display
   - Rating count display

5. **Responsive Grids**
   - 2-6 columns based on viewport
   - Horizontal scrolling sections
   - Sticky header navigation

## 📦 Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to see the magic ✨

## 🎨 IMDb Design Features Implemented

### Homepage:
1. ✅ IMDb header with yellow logo and search bar
2. ✅ Auto-rotating hero carousel with featured movies
3. ✅ Yellow star ratings (/10 system)
4. ✅ Movie cards with bookmark and play buttons
5. ✅ Horizontal scrolling "Featured Today" section
6. ✅ Tabbed "What to Watch" interface
7. ✅ "Coming Soon" grid layout
8. ✅ "Browse by Genre" buttons
9. ✅ "Top News" cards with images
10. ✅ Footer with app links and social media

### Movie Detail Page:
1. ✅ Two-column layout (poster + info)
2. ✅ IMDb rating display with yellow star
3. ✅ "Rate" button for user ratings
4. ✅ Genre tags
5. ✅ Plot summary section
6. ✅ Director/Writer credits
7. ✅ Videos section with thumbnails
8. ✅ Photos gallery with horizontal scrolling (669 photos indicator)
9. ✅ Top Cast grid
10. ✅ "More Like This" recommendations
11. ✅ Details section with production info

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── globals.css         # Global styles & animations
│   ├── page.tsx            # Homepage with hero & sections
│   └── movie/
│       └── [id]/
│           └── page.tsx    # Dynamic movie detail page
├── components/
│   ├── Navigation.tsx      # Sticky nav with glass effect
│   └── MovieCard.tsx       # Reusable movie card component
└── data/
    └── movies.ts           # Movie data & TypeScript types
```

## 🎬 Movie Data

Currently includes:
- **Featured**: Zootopia 2
- **Now Playing**: Nosferatu, Sonic 3, Mufasa, Wicked
- **Coming Soon**: Captain America, Thunderbolts, Snow White, Fantastic Four
- **Trending**: Curated selection from above

All movies include:
- High-quality posters (IMDB links)
- Backdrop images (Unsplash)
- Full metadata (rating, duration, genres)
- Cast and crew information
- User scores and ratings

## 🎨 Customization

### Colors
Edit `src/app/globals.css` to change IMDb colors:
```css
:root {
  --imdb-yellow: #F5C518;
  --imdb-black: #000000;
  --imdb-gray: #1F1F1F;
}
```

### Movie Data
Edit `src/data/movies.ts` to add/modify movies with real IMDb data.

## 📱 Responsive Breakpoints

- **Mobile**: < 768px (2 columns)
- **Tablet**: 768px - 1024px (3 columns)
- **Desktop**: > 1024px (4-5 columns)

## 🌟 Performance

- Lazy loading images
- Optimized animations with CSS transforms
- Efficient re-renders with React hooks
- Code splitting with Next.js App Router

## 📄 License

Educational project - Movie data and images belong to their respective owners.

---

**Built with ❤️ using advanced front-end skills**
