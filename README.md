# Recipe AI - Smart Recipe Recommendation System

A clean, modern, and user-friendly website interface for an AI-generated recipe recommendation system based on available ingredients.

## Features

### 1. Home Page
- Simple welcome section with ingredient search bar
- Quick action buttons for generating recipes and uploading ingredient images
- Navigation to all main sections
- Featured recipes preview

### 2. Ingredient Input Section
- **Text Input**: Type ingredients manually with autocomplete suggestions
- **Voice Input**: Speak your ingredients for hands-free entry (simulated)
- **Image Upload**: Upload photos of ingredients for recognition (simulated)
- **Quick Add**: One-click buttons for common ingredients
- **Inventory Tracker**: Select items from your pantry with expiry tracking

### 3. Recipe Suggestions Page
- Card-based layout displaying recipes with images
- Ingredient matching indicators showing percentage match
- Substitution suggestions for missing ingredients
- Filter options: difficulty, cooking time, cuisine
- Sort options: best match, cooking time, difficulty

### 4. Recipe Details Page
- Full recipe view with hero image
- Tabbed interface: Overview, Ingredients, Instructions, Nutrition
- Step-by-step cooking instructions with progress tracking
- Safety reminders and warnings for critical steps
- Nutritional information display
- Similar recipe suggestions
- Recipe rating system

### 5. Meal Planning Page
- Weekly planner layout (Monday-Sunday)
- Click to add meals from recipe collection
- Auto-generated shopping list
- Weekly statistics: meals planned, prep time, calories
- Smart suggestions based on preferences
- Save and export functionality

### 6. User Profile Page
- Personal information settings
- Cooking skill level selector (Beginner/Intermediate/Advanced)
- Maximum cooking time preference
- Default servings setting
- Dietary restrictions selection
- Food allergies warnings
- Preferred cuisines selection
- Data export option

### 7. Food Waste Reduction Feature
- Priority ingredients list sorted by expiry date
- Color-coded urgency levels (red/amber/green)
- Recipe suggestions using expiring ingredients
- Storage tips for prolonging ingredient freshness
- Impact statistics (savings, CO₂ prevented)
- Expired items tracking

## Design System

### Color Palette
- **Primary**: Sage Green (#6BA36B, #4A7C4A)
- **Background**: Warm Cream (#FDFCF8, #FAF8F0, #F5F0E8)
- **Accent**: Warm Sand (#EDE6D3, #D4C4A8)
- **Text**: Warm Dark (#5C4A3A, #8B7355)
- **Status**: Success (#22C55E), Warning (#F59E0B), Danger (#DC2626)

### Typography
- **Primary Font**: Inter (sans-serif)
- **Display Font**: Playfair Display (serif)
- **Sizes**: Responsive scaling from 0.75rem to 3.5rem

### Components
- Rounded cards with soft shadows
- Pill-shaped buttons and tags
- Consistent spacing system
- Mobile-first responsive design

## File Structure

```
recipe_ai/
├── index.html              # Home page
├── ingredients.html        # Ingredient input page
├── recipes.html           # Recipe suggestions page
├── recipe-detail.html     # Individual recipe details
├── meal-planner.html      # Weekly meal planner
├── profile.html          # User profile settings
├── waste-reduction.html   # Food waste reduction feature
├── styles.css            # Shared CSS styles
├── script.js             # Shared JavaScript and data
├── netlify.toml          # Deployment configuration
├── .gitignore           # Git ignore rules
└── README.md            # Project documentation
```

## Pages Breakdown

| Page | Features |
|------|----------|
| **index.html** | Hero section, search bar, feature cards, quick actions, popular recipes preview |
| **ingredients.html** | Text/voice/image input, ingredient list, quick add chips, inventory tracker, expiring alerts |
| **recipes.html** | Filter bar, sorting, recipe grid with match indicators, no results state |
| **recipe-detail.html** | Hero image, tab navigation, ingredients list with substitutions, step-by-step instructions with warnings, nutrition grid, rating system |
| **meal-planner.html** | Weekly grid, recipe selector modal, shopping list, statistics dashboard, save/export |
| **profile.html** | User info, skill selector, time slider, servings control, dietary preferences grid, allergy warnings, cuisine chips |
| **waste-reduction.html** | Statistics cards, priority ingredients list, recipe suggestions, storage tips, expired items |

## Technical Features

### Responsive Design
- Mobile navigation with bottom bar
- Responsive grid layouts
- Touch-friendly interface elements
- Optimized for all screen sizes

### Data Management
- Sample recipe data with 6 diverse recipes
- Inventory tracking with expiry dates
- Local storage for user preferences and meal plans
- Ingredient matching algorithm

### User Experience
- Smooth animations and transitions
- Loading states and feedback
- Form validation
- Toast notifications
- Keyboard navigation support

## How to Use

1. **Start on the Home Page**: Get an overview of the app and use the quick search
2. **Add Ingredients**: Go to the Ingredients page and add what you have
3. **Find Recipes**: Browse matching recipes on the Recipes page
4. **Cook**: Follow step-by-step instructions on the Recipe Detail page
5. **Plan Ahead**: Use the Meal Planner to organize your week
6. **Reduce Waste**: Check the Waste Reduction page for expiring items
7. **Customize**: Set your preferences in the Profile page

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Deployment

The project is configured for deployment on Netlify:
- Static site generation
- SPA routing support via netlify.toml
- Optimized for performance

## Future Enhancements

- Real AI-powered ingredient recognition
- Voice input with speech-to-text API
- Recipe favorites and collections
- Shopping list email export
- Social sharing features
- Nutritional goal tracking
- Recipe scaling calculator
- Print-friendly recipe cards

---

Built with HTML, CSS, and vanilla JavaScript. No frameworks required - just open the files in a browser to get started!
