📦 project-root/
├── 📁 public/ # Static files (images, fonts, icons)
│
├── 📁 src/ # All app source code (recommended)
│ ├── 📁 app/ # App Router pages, layouts, API routes
│ │ ├── layout.js # Main layout (header, sidebar, theme, etc.)
│ │ ├── page.js # Home/landing page
│ │ ├── loading.js # Global loading UI
│ │ ├── not-found.js # 404 page
│ │ │
│ │ ├── 📁 (auth)/ # Grouped routes (not exposed in URL)
│ │ │ ├── signin/ # Sign in page/module
│ │ │ │ ├── page.js  
│ │ │ ├── callback/ # OAuth callback page
│ │ │ ├── page.js  
│ │ │
│ │ ├── 📁 dashboard/ # Protected pages
│ │ │ ├── page.js  
│ │ │ ├── layout.js # With sidebar/nav specific to dashboard
│ │ │ └── 📁 charts/  
│ │ │ └── page.js # Chart view page
│ │ │
│ │ ├── 📁 api/ # Server-side API endpoints
│ │ │ ├── auth/
│ │ │ │ └── [...nextauth]/route.js
│ │ │ └── users/
│ │ │ └── route.js # Example POST/GET
│ │ │
│ │ └── 📁 (marketing)/ # Landing/public pages
│ │ └── about/page.js
│ │
│ ├── 📁 components/ # UI building blocks (reuse everywhere)
│ │ ├── ui/ # Buttons, modals, tables, etc.
│ │ ├── layout/ # Navbar, Sidebar, Footer
│ │ └── charts/ # Chart components (e.g., D3, Recharts)
│ │
│ ├── 📁 lib/ # Helpers, utils, constants, services
│ │ ├── utils.js
│ │ ├── axios.js
│ │ ├── constants.js
│ │ └── validation.js
│ │
│ ├── 📁 providers/ # Global providers (auth, theme, query)
│ │ ├── ThemeProvider.js
│ │ └── AuthProvider.js
│ │
│ ├── 📁 styles/ # Global CSS or SCSS
│ │ ├── globals.css
│ │ └── variables.css
│ │
│ └── 📁 hooks/ # Custom hooks
│ ├── useAuth.js
│ ├── useChartData.js
│ └── useTheme.js
│
├── .env # Environment variables
├── next.config.mjs # Next.js config
├── package.json
└── README.md

#

#

#

Common Architecture Pattern (Recommended)
src/
├─ app/ # Routes (SSR/ISR/SSG) + Page UI
├─ components/
│ ├─ ui/ # Reusable UI kit (design system)
│ └─ [feature]/ # Page/feature-specific UI
├─ features/ # (Optional) Organized business modules (auth, blog..)
├─ lib/ # API calls, server utilities, validation
├─ hooks/ # Custom hooks
├─ providers/ # Auth, Theme, Query, etc.
├─ styles/ # Styles, themes
└─ services/ # Business logic API (optional)

#

#

#

Modern Practical Example (E-commerce Next.js)
src/
├─ app/ # Routes/pages
├─ features/
│ ├─ auth/
│ ├─ cart/
│ ├─ products/
│ └─ orders/
├─ components/
│ ├─ ui/ # Buttons, modals, inputs, toast...
│ └─ common/ # Headers, sidebars, footers...
├─ services/ # Payment service, cart service, auth service...
├─ providers/ # AuthProvider, QueryProvider
├─ lib/ # axios, api utils, validators
├─ hooks/
└─ styles/
$
$
$
$
$
v
🧱 When Should You Use a Service Layer?

If app grows large (many APIs), then separate:

src/lib/services/
├─ user.service.js
├─ product.service.js
└─ order.service.js
\
\
\
\
\
\
\
\
📦 project-root/
├── 📁 public/
│ ├── images/
│ ├── icons/
│ └── fonts/
│
├── 📁 src/
│ ├── 📁 app/
│ │ ├── layout.js
│ │ ├── page.js
│ │ ├── loading.js
│ │ ├── error.js # ✨ ADD
│ │ ├── not-found.js
│ │ │
│ │ ├── 📁 (auth)/
│ │ │ ├── signin/page.js
│ │ │ └── callback/page.js
│ │ │
│ │ ├── 📁 (marketing)/
│ │ │ ├── about/page.js
│ │ │ └── pricing/page.js
│ │ │
│ │ ├── 📁 dashboard/
│ │ │ ├── layout.js
│ │ │ ├── page.js
│ │ │ ├── loading.js # ✨ ADD
│ │ │ └── 📁 charts/
│ │ │ └── page.js
│ │ │
│ │ └── 📁 api/
│ │ ├── 📁 auth/[...nextauth]/route.js
│ │ └── 📁 users/route.js
│ │
│ ├── 📁 components/
│ │ ├── 📁 ui/ # Shadcn/Radix components
│ │ │ ├── button.jsx
│ │ │ ├── card.jsx
│ │ │ └── dialog.jsx
│ │ ├── 📁 layout/
│ │ │ ├── navbar.jsx
│ │ │ ├── sidebar.jsx
│ │ │ └── footer.jsx
│ │ └── 📁 charts/
│ │ └── line-chart.jsx
│ │
│ ├── 📁 lib/
│ │ ├── 📁 api/ # ✨ ORGANIZE
│ │ │ ├── client.js
│ │ │ └── endpoints.js
│ │ ├── 📁 validations/ # ✨ ADD
│ │ │ └── schemas.js
│ │ ├── utils.js
│ │ └── constants.js
│ │
│ ├── 📁 hooks/
│ │ ├── useAuth.js
│ │ ├── useChartData.js
│ │ └── useMediaQuery.js # ✨ ADD common hooks
│ │
│ ├── 📁 providers/
│ │ ├── theme-provider.jsx
│ │ ├── auth-provider.jsx
│ │ └── query-provider.jsx # ✨ ADD for React Query
│ │
│ ├── 📁 types/ # ✨ ADD (if using TypeScript)
│ │ ├── index.ts
│ │ └── api.ts
│ │
│ ├── 📁 config/ # ✨ ADD (optional)
│ │ ├── site.js
│ │ └── env.js
│ │
│ ├── 📁 styles/
│ │ ├── globals.css
│ │ └── variables.css
│ │
│ └── middleware.js # ✨ ADD
│
├── .env.local
├── .env.example # ✨ ADD
├── next.config.mjs
├── tailwind.config.js # ✨ ADD if using Tailwind
├── tsconfig.json # If TypeScript
├── .eslintrc.json
├── .prettierrc
└── package.json
