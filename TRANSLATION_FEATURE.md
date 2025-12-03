# Bangla Translation Feature

## Overview
The STEM SimuLearn platform now supports bilingual functionality with English and Bangla (Bengali) languages. Users can seamlessly switch between languages using a toggle button in the navigation bar.

## Features Implemented

### 1. **Translation Infrastructure**
- **Language Context** (`frontend/src/contexts/LanguageContext.tsx`)
  - React Context for managing language state globally
  - Persists language preference in localStorage
  - Dynamic translation loading based on selected language
  - `useLanguage()` hook for easy access to translation functions

### 2. **Language Switcher Component**
- **Location**: Top navigation bar (desktop and mobile)
- **Component**: `frontend/src/components/LanguageSwitcher.tsx`
- **Features**:
  - Beautiful gradient button with language icon
  - Shows opposite language name (e.g., shows "বাংলা" when English is active)
  - Smooth transitions and hover effects

### 3. **Translation Files**
- **English**: `frontend/src/translations/en.json`
- **Bangla**: `frontend/src/translations/bn.json`

### 4. **Translated Components**
All major UI components are fully translated:
- ✅ Navbar (navigation links, tagline)
- ✅ Hero section (titles, CTAs, stats, badges)
- ✅ Features section
- ✅ Stats section
- ✅ CTA (Call-to-Action) section
- ✅ Footer (all sections and links)
- ✅ Simulations page
- ✅ AI Tutor panel

### 5. **Bilingual AI Tutor**
The AI tutor now responds in the selected language:
- **Backend Service** (`backend/src/services/aiService.js`)
  - Language parameter passed to AI model
  - System prompts adjusted based on language
  - AI generates responses in Bengali when `language='bn'`
  
- **Frontend Integration** (`frontend/src/components/AITutorPanel.tsx`)
  - Passes current language to API calls
  - Updates suggestions based on language
  - UI labels translate automatically

### 6. **API Updates**
- **Chat Endpoint**: `/api/ai/chat` now accepts `language` parameter
- **Suggestions Endpoint**: `/api/ai/suggestions` now accepts `language` parameter

## Usage

### For Users
1. Look for the language switcher button in the top-right corner of the navigation bar
2. Click the button to toggle between English and Bangla
3. The entire interface, including AI responses, will update immediately
4. Your preference is saved automatically

### For Developers

#### Adding New Translations
1. Open both translation files:
   - `frontend/src/translations/en.json`
   - `frontend/src/translations/bn.json`

2. Add your key-value pairs in the same structure:
```json
// en.json
{
  "section": {
    "key": "English text"
  }
}

// bn.json
{
  "section": {
    "key": "বাংলা পাঠ্য"
  }
}
```

#### Using Translations in Components
```tsx
import { useLanguage } from '../contexts/LanguageContext';

function MyComponent() {
  const { t, language } = useLanguage();
  
  return (
    <div>
      <h1>{t('section.key')}</h1>
      <p>Current language: {language}</p>
    </div>
  );
}
```

#### Passing Language to Backend
```typescript
import { useLanguage } from '../contexts/LanguageContext';

function MyComponent() {
  const { language } = useLanguage();
  
  const callAPI = async () => {
    const response = await fetch('/api/endpoint', {
      method: 'POST',
      body: JSON.stringify({ 
        data: '...',
        language // Pass language to backend
      })
    });
  };
}
```

## Translation Coverage

### Frontend
- Navigation: 100%
- Home page: 100%
- Simulations page: 100%
- Footer: 100%
- Common UI elements: 100%

### AI Tutor
- System prompts: 100%
- Suggestions: 100%
- Responses: 100% (AI-generated)

### Simulations
- Titles and descriptions: Ready for translation
- Controls and labels: Can be extended

## Technical Details

### Language Codes
- **English**: `en`
- **Bangla**: `bn`

### Storage
- Language preference stored in browser's `localStorage`
- Key: `language`
- Auto-loads on page refresh

### Performance
- Translations loaded dynamically (code-splitting)
- No performance impact on page load
- Instant language switching

## Future Enhancements
- [ ] Add more languages (Hindi, Spanish, French, etc.)
- [ ] Add translation admin panel
- [ ] Implement translation validation
- [ ] Add right-to-left (RTL) support if needed
- [ ] Translate simulation-specific content
- [ ] Add language detection based on browser settings

## Notes
- The AI tutor uses Google's Gemini 2.5 Flash model which has excellent Bengali language support
- All Bengali text uses proper Unicode encoding
- The translation system is extensible and can easily support additional languages

## Testing
To test the translation feature:
1. Start the development servers (`npm run dev`)
2. Click the language switcher in the navbar
3. Navigate through different pages
4. Interact with the AI tutor in both languages
5. Verify that all text updates correctly

---

**Created**: December 2025  
**Version**: 1.0.0
