# Partner Portal Web Application

[![Deploy to GitHub Pages](https://github.com/arcain0s/partner-portal/actions/workflows/deploy.yml/badge.svg)](https://github.com/arcain0s/partner-portal/actions/workflows/deploy.yml)

A production-quality partner portal built with React, TypeScript, Vite, and Tailwind CSS.

## 🌐 Live Demo

**[View Live Application](https://arcain0s.github.io/partner-portal/)**

The application is automatically deployed to GitHub Pages on every push.

## Features

### Core Functionality
- **Authentication System**: Secure login with session management
- **Dashboard**: Real-time metrics, charts, and customer insights
- **Organization Management**: Manage partner organizations (Admin only)
- **Subscription Management**: View and manage billing details
- **Customer Access**: Handle customer accounts and permissions
- **Marketplace**: Product listings with sales analytics
- **Resources**: Documentation, guides, and downloads
- **Reports**: Generate and download performance reports
- **Support Center**: Ticketing system and FAQs

### Technical Features
- **Dark Mode**: Automatic theme switching with user preference detection
- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop
- **Role-Based Access**: Admin vs Standard partner permissions
- **Type Safety**: Full TypeScript implementation
- **Loading States**: Elegant loading indicators throughout
- **Error Handling**: Comprehensive error boundaries and messages
- **Modern UI**: Clean, professional Material Design-inspired interface

## Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite 7** - Fast build tool and dev server
- **Tailwind CSS v4** - Utility-first styling
- **React Router 7** - Client-side routing
- **Lucide React** - Beautiful icons
- **Context API** - State management (Auth & Theme)

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
# Create optimized production build
npm run build

# Preview production build
npm run preview
```

## Demo Credentials

Use these credentials to test different user roles:

**Admin User:**
- Email: `admin@example.com`
- Password: `password`
- Access: All features including Organizations

**Standard Partner:**
- Email: `partner@example.com`
- Password: `password`
- Access: Standard features (Organizations hidden)

## Project Structure

```
src/
├── components/
│   ├── auth/           # Authentication components
│   ├── common/         # Reusable components (Loading, Error)
│   ├── dashboard/      # Dashboard-specific components
│   └── layout/         # Layout components (Sidebar, Header)
├── contexts/
│   ├── AuthContext.tsx # Authentication state management
│   └── ThemeContext.tsx # Dark mode state management
├── data/
│   └── mockData.ts     # Mock data for demo
├── pages/              # Route pages
│   ├── Login.tsx
│   ├── Dashboard.tsx
│   ├── Organizations.tsx
│   └── ...
├── types/              # TypeScript type definitions
├── App.tsx             # Main app with routing
└── main.tsx           # App entry point
```

## Key Features Explained

### Authentication
The app uses Context API for auth state with localStorage persistence. Login is mocked but structured for easy API integration.

### Dark Mode
System preference detection with manual toggle. Theme persists across sessions.

### Responsive Design
Mobile-first approach with:
- Collapsible sidebar on mobile
- Responsive tables and grids
- Touch-friendly interactions

### Role-Based Access
Admin users see additional menu items (Organizations). Easily extensible for more granular permissions.

## Customization

### Colors
Edit `tailwind.config.js` to customize the color scheme:
```js
theme: {
  extend: {
    colors: {
      primary: {...},
      // Add custom colors
    }
  }
}
```

### Mock Data
Update `src/data/mockData.ts` to change demo data.

### API Integration
Replace mock auth in `src/contexts/AuthContext.tsx` with real API calls:
```typescript
const login = async (email: string, password: string) => {
  const response = await fetch('/api/login', {
    method: 'POST',
    body: JSON.stringify({ email, password })
  });
  const user = await response.json();
  // ... handle response
};
```

## Development

```bash
# Run dev server with hot reload
npm run dev

# Run type checking
npm run tsc

# Run linter
npm run lint

# Build for production
npm run build
```

## Deployment

### GitHub Pages (Automatic)

The application is configured to automatically deploy to GitHub Pages when you push to your branch.

**Setup Steps:**
1. Go to your GitHub repository settings
2. Navigate to **Pages** in the sidebar
3. Under "Build and deployment":
   - Source: Select **GitHub Actions**
4. Push your code - the workflow will automatically build and deploy

Your site will be available at: `https://[your-username].github.io/partner-portal/`

The deployment workflow is located at `.github/workflows/deploy.yml` and runs automatically on every push.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT

## Contributing

Contributions are welcome! Please open an issue or submit a pull request.

---

Built with ❤️ using React, TypeScript, and Tailwind CSS
