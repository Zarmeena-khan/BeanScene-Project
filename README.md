# BeanScene ☕ — Every Cup Tells a Story

A production-ready Next.js 14 coffee discovery web app with AI-powered chatbot, recipe explorer, favorites management, and community features.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- Google Gemini API key (free)

### Installation

1. **Clone or navigate to project:**
   ```bash
   cd BeanScene-Chatbot
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   Create `.env.local` in the root directory:
   ```
   GROQ_API_KEY=your_groq_api_key_here
   ```
   
   Get your free API key at: https://console.groq.com/

4. **Run development server:**
   ```bash
   npm run dev
   ```
   
   Open [http://localhost:3000](http://localhost:3000) in your browser.

5. **Build for production:**
   ```bash
   npm run build
   npm start
   ```

## 📁 Project Structure

```
beanscene/
├── app/
│   ├── layout.jsx                 # Root layout with providers
│   ├── page.jsx                   # Homepage
│   ├── globals.css                # Design system & animations
│   ├── recipes/
│   │   ├── page.jsx               # Recipe explorer
│   │   └── [id]/
│   │       ├── page.jsx           # Recipe detail (server)
│   │       └── client.jsx         # Recipe detail (client)
│   ├── favorites/
│   │   └── page.jsx               # Saved recipes
│   ├── community/
│   │   └── page.jsx               # Community page
│   └── api/
│       ├── chat/route.js          # Gemini chatbot API
│       ├── recipes/route.js       # Recipes API
│       └── newsletter/route.js    # Newsletter signup
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx             # Navigation bar
│   │   └── Footer.jsx             # Footer
│   ├── home/
│   │   ├── HeroSection.jsx        # Hero section
│   │   ├── FeaturesBar.jsx        # Features bar
│   │   ├── AboutSection.jsx       # About section
│   │   ├── FeaturedRecipes.jsx    # Featured recipes
│   │   ├── CommunityStats.jsx     # Community stats
│   │   ├── Newsletter.jsx         # Newsletter signup
│   │   ├── Testimonials.jsx       # Testimonials
│   │   └── BookingSection.jsx     # Booking form
│   ├── recipes/
│   │   ├── RecipeGrid.jsx         # Recipe grid display
│   │   ├── RecipeCard.jsx         # Single recipe card
│   │   ├── FilterSidebar.jsx      # Filter controls
│   │   ├── SearchBar.jsx          # Search input
│   │   └── SortBar.jsx            # Sort & view controls
│   ├── ui/
│   │   ├── Button.jsx             # Button component
│   │   ├── Badge.jsx              # Badge component
│   │   ├── StarRating.jsx         # Star rating
│   │   ├── SkeletonCard.jsx       # Loading skeleton
│   │   └── LoadingSpinner.jsx     # Loading spinner
│   └── chatbot/
│       └── ChatWidget.jsx         # Floating chat widget
├── context/
│   ├── FavoritesContext.jsx       # Favorites provider
│   └── ChatContext.jsx            # Chat provider
├── hooks/
│   ├── useFavorites.js            # Favorites hook
│   ├── useChat.js                 # Chat hook
│   └── useFilter.js               # Filter hook
├── data/
│   └── recipes.js                 # 15 recipes data
├── lib/
│   └── gemini.js                  # Gemini utilities
├── public/
│   └── images/                    # Static images
├── package.json
├── tailwind.config.js
├── next.config.js
└── .env.local                     # Environment variables
```

## 🎨 Design System

### Colors (CSS Variables)
- **Primary:** `#6B3A2A` (Brown Dark)
- **Secondary:** `#A0522D` (Brown Mid)
- **Accent:** `#C8860A` (Amber)
- **Background:** `#F5ECD7` (Cream)
- **Surface:** `#FFFFFF` (White)
- **Text Dark:** `#2C1810`
- **Text Mid:** `#7A5C4A`

### Fonts
- **Playfair Display** — Headings (Editorial)
- **Lato** — Body text (Clean)
- **Dancing Script** — Brand logo

### Components
- Buttons (Primary, Secondary, Outline, Ghost)
- Badges (Brown, Amber, Cream, Success)
- Cards with hover effects
- Responsive grid layouts

## 📖 Pages

### Homepage (/)
- Hero section with CTA
- Features bar
- About section
- Featured recipes carousel
- Community statistics
- Newsletter signup
- Testimonials
- Booking form

### Recipe Explorer (/recipes)
- Search recipes by name/tags
- Filter by:
  - Category (Espresso, Latte, Cold, etc.)
  - Mood (Energize, Relax, Focus, Social)
  - Strength (Mild, Medium, Strong)
  - Serving Temperature (Hot, Cold)
- Sort by (Popular, Quickest, Newest)
- View toggle (Grid/List)

### Recipe Detail (/recipes/[id])
- Full recipe with image
- Ingredients checklist
- Step-by-step instructions
- Save to favorites
- Mood tags
- Related recipes
- Ask Bean Buddy (chatbot)

### My Saved Brews (/favorites)
- View all saved recipes
- Quick stats (total saved, categories)
- Remove from favorites
- Empty state with CTA

### Community (/community)
- Community statistics
- Latest reviews
- Top brewers
- Share brew CTA

## 🤖 Bean Buddy - AI Chatbot

Bean Buddy is a warm, knowledgeable coffee expert powered by Google Gemini API.

### Features
- Answers coffee questions
- Recommends recipes by mood/preference
- Helps with brewing techniques
- Supports Urdu-English mix for cultural relevance
- Available as floating widget on all pages
- Persists message history (last 10 messages)
- Quick reply suggestions

### System Prompt Highlights
- Only discusses coffee and BeanScene
- Polite redirects for off-topic questions
- Enthusiastic and warm tone
- Knowledgeable about Pakistani coffee culture
- Keeps responses under 100 words

## 📡 API Routes

### POST /api/chat
Handles chatbot conversations with Gemini API.

**Request:**
```json
{
  "message": "What's a good coffee for morning focus?",
  "history": [...]
}
```

**Response:**
```json
{
  "reply": "For morning focus, I'd recommend..."
}
```

### GET /api/recipes
Returns filtered recipes based on query parameters.

**Query Parameters:**
- `category` — Filter by category
- `mood` — Filter by mood (comma-separated)
- `strength` — Filter by strength
- `servingTemp` — Filter by serving temperature

### POST /api/newsletter
Handles newsletter email subscriptions.

**Request:**
```json
{
  "email": "user@example.com"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Successfully subscribed to BeanScene newsletter!"
}
```

## 🎯 Features

✅ **15 Curated Recipes** — From classic espresso to Pakistani specialties
✅ **AI Chatbot** — Bean Buddy powered by Gemini 2.0 Flash Lite
✅ **Favorites Management** — Save and manage favorite recipes (localStorage)
✅ **Smart Filtering** — Filter by mood, strength, temperature, category
✅ **Search** — Find recipes by name, description, or tags
✅ **Responsive Design** — Mobile, tablet, and desktop optimized
✅ **Animations** — Smooth fade-in, shimmer, and scroll effects
✅ **SEO Ready** — Static generation for recipe pages
✅ **Performance** — Optimized images, code splitting
✅ **Accessibility** — Keyboard navigation, semantic HTML

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial BeanScene commit"
   git branch -M main
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Deploy:**
   - Go to [vercel.com](https://vercel.com)
   - Import your repository
   - Add `GROQ_API_KEY` environment variable
   - Deploy

3. **Domain:**
   - Vercel provides a free `.vercel.app` domain
   - Connect your custom domain in Vercel dashboard

### Environment Variables for Production
```
GROQ_API_KEY=your_api_key
```

## 📦 Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS + Custom CSS
- **Icons:** lucide-react (NO emojis)
- **Fonts:** Google Fonts (next/font/google)
- **AI/ML:** Google Gemini API
- **State:** React Context API + Hooks
- **Storage:** localStorage (favorites)
- **Images:** Unsplash (external URLs)
- **Build:** Vercel (recommended)

## 🔧 Customization

### Change Colors
Edit CSS variables in `app/globals.css`:
```css
:root {
  --brown-dark: #6B3A2A;
  --amber: #C8860A;
  /* ... */
}
```

### Modify Recipes
Edit `data/recipes.js` to add/modify recipes:
```javascript
{
  id: "recipe-id",
  name: "Recipe Name",
  category: "Espresso",
  mood: ["energize"],
  // ...
}
```

### Customize Chat System Prompt
Edit `SYSTEM_PROMPT` in `app/api/chat/route.js`

### Update Brand Name
Search and replace "BeanScene" throughout codebase

## 📝 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
```

## ⚠️ Important Notes

1. **API Key Security:** Always keep `GROQ_API_KEY` in `.env.local`. Never commit to GitHub.
2. **Image URLs:** All recipe images use Unsplash URLs (free, no attribution required for display).
3. **Favorites:** Stored in browser localStorage (not synced across devices).
4. **Newsletter:** Currently stores in memory (add database for persistence).
5. **Static Generation:** Recipe detail pages are pre-generated at build time for performance.

## 🐛 Troubleshooting

### Port 3000 already in use
```bash
npm run dev -- -p 3001
```

### Missing API key error
Ensure `.env.local` file exists with `GROQ_API_KEY=your_key`

### Images not loading
Check Unsplash URLs are valid or update with your own image URLs

### Build fails
Clear `.next` folder and rebuild:
```bash
rm -rf .next
npm run build
```

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Review [Next.js documentation](https://nextjs.org/docs)
3. Check [Gemini API docs](https://ai.google.dev/)
4. Review error messages in terminal/browser console

## 📄 License

This project is open-source and ready for commercial use.

---

**BeanScene — Every Cup Tells a Story** ☕

Built with ❤️ for coffee lovers everywhere.
