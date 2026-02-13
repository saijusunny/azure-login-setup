# Next.js Production Architecture Pattern

Complete architecture guide for building scalable Next.js applications with best practices.

---

## 📁 Complete Project Structure

```markdown
📦 project-root/
├── 📁 public/ # Static assets
│ ├── images/
│ ├── icons/
│ ├── fonts/
│ └── favicon.ico
│
├── 📁 src/ # All source code
│ │
│ ├── 📁 app/ # App Router (Next.js 13+)
│ │ ├── layout.tsx # Root layout (HTML, body, providers)
│ │ ├── page.tsx # Home page (/)
│ │ ├── loading.tsx # Global loading UI
│ │ ├── error.tsx # Error boundary
│ │ ├── global-error.tsx # Global error handler
│ │ ├── not-found.tsx # 404 page
│ │ ├── robots.ts # SEO: robots.txt
│ │ ├── sitemap.ts # SEO: sitemap.xml
│ │ ├── manifest.ts # PWA manifest
│ │ │
│ │ ├── 📁 (auth)/ # Route group: Authentication
│ │ │ ├── layout.tsx # Auth layout (centered form, etc.)
│ │ │ ├── signin/
│ │ │ │ ├── page.tsx
│ │ │ │ └── loading.tsx
│ │ │ ├── signup/
│ │ │ │ └── page.tsx
│ │ │ ├── forgot-password/
│ │ │ │ └── page.tsx
│ │ │ └── callback/ # OAuth callback
│ │ │ └── page.tsx
│ │ │
│ │ ├── 📁 (marketing)/ # Route group: Public pages
│ │ │ ├── layout.tsx # Marketing layout (navbar, footer)
│ │ │ ├── about/
│ │ │ │ └── page.tsx
│ │ │ ├── pricing/
│ │ │ │ └── page.tsx
│ │ │ ├── blog/
│ │ │ │ ├── page.tsx # Blog list
│ │ │ │ └── [slug]/
│ │ │ │ └── page.tsx # Blog post
│ │ │ └── contact/
│ │ │ └── page.tsx
│ │ │
│ │ ├── 📁 dashboard/ # Protected area
│ │ │ ├── layout.tsx # Dashboard layout (sidebar, nav)
│ │ │ ├── page.tsx # Dashboard home
│ │ │ ├── loading.tsx
│ │ │ ├── error.tsx
│ │ │ ├── 📁 settings/
│ │ │ │ ├── page.tsx
│ │ │ │ ├── profile/
│ │ │ │ │ └── page.tsx
│ │ │ │ └── billing/
│ │ │ │ └── page.tsx
│ │ │ ├── 📁 analytics/
│ │ │ │ └── page.tsx
│ │ │ └── 📁 projects/
│ │ │ ├── page.tsx # Projects list
│ │ │ ├── new/
│ │ │ │ └── page.tsx
│ │ │ └── [id]/
│ │ │ ├── page.tsx # Project detail
│ │ │ └── edit/
│ │ │ └── page.tsx
│ │ │
│ │ └── 📁 api/ # API Routes
│ │ ├── 📁 auth/
│ │ │ ├── [...nextauth]/
│ │ │ │ └── route.ts # NextAuth.js
│ │ │ ├── register/
│ │ │ │ └── route.ts
│ │ │ └── logout/
│ │ │ └── route.ts
│ │ ├── 📁 users/
│ │ │ ├── route.ts # GET, POST /api/users
│ │ │ └── [id]/
│ │ │ └── route.ts # GET, PUT, DELETE /api/users/:id
│ │ ├── 📁 projects/
│ │ │ ├── route.ts
│ │ │ └── [id]/
│ │ │ └── route.ts
│ │ └── 📁 webhooks/
│ │ └── stripe/
│ │ └── route.ts
│ │
│ ├── 📁 components/ # React components
│ │ ├── 📁 ui/ # Base UI components (shadcn/ui style)
│ │ │ ├── button.tsx
│ │ │ ├── card.tsx
│ │ │ ├── dialog.tsx
│ │ │ ├── dropdown-menu.tsx
│ │ │ ├── input.tsx
│ │ │ ├── label.tsx
│ │ │ ├── select.tsx
│ │ │ ├── table.tsx
│ │ │ ├── tabs.tsx
│ │ │ ├── toast.tsx
│ │ │ └── tooltip.tsx
│ │ │
│ │ ├── 📁 layout/ # Layout components
│ │ │ ├── navbar.tsx
│ │ │ ├── sidebar.tsx
│ │ │ ├── footer.tsx
│ │ │ ├── header.tsx
│ │ │ └── mobile-nav.tsx
│ │ │
│ │ ├── 📁 forms/ # Form components
│ │ │ ├── login-form.tsx
│ │ │ ├── signup-form.tsx
│ │ │ ├── profile-form.tsx
│ │ │ └── project-form.tsx
│ │ │
│ │ ├── 📁 charts/ # Data visualization
│ │ │ ├── line-chart.tsx
│ │ │ ├── bar-chart.tsx
│ │ │ └── pie-chart.tsx
│ │ │
│ │ └── 📁 shared/ # Shared/common components
│ │ ├── loading-spinner.tsx
│ │ ├── error-message.tsx
│ │ ├── empty-state.tsx
│ │ └── page-header.tsx
│ │
│ ├── 📁 features/ # Feature-based modules (optional)
│ │ ├── 📁 auth/
│ │ │ ├── components/
│ │ │ │ ├── login-button.tsx
│ │ │ │ └── auth-guard.tsx
│ │ │ ├── hooks/
│ │ │ │ ├── use-auth.ts
│ │ │ │ └── use-session.ts
│ │ │ ├── services/
│ │ │ │ └── auth-service.ts
│ │ │ ├── types/
│ │ │ │ └── auth.types.ts
│ │ │ └── utils/
│ │ │ └── auth-helpers.ts
│ │ │
│ │ ├── 📁 projects/
│ │ │ ├── components/
│ │ │ ├── hooks/
│ │ │ ├── services/
│ │ │ └── types/
│ │ │
│ │ └── 📁 analytics/
│ │ ├── components/
│ │ ├── hooks/
│ │ └── services/
│ │
│ ├── 📁 lib/ # Libraries & utilities
│ │ ├── 📁 api/
│ │ │ ├── client.ts # Axios/fetch instance
│ │ │ ├── endpoints.ts # API endpoint constants
│ │ │ └── error-handler.ts # API error handling
│ │ │
│ │ ├── 📁 auth/
│ │ │ ├── session.ts # Session management
│ │ │ ├── permissions.ts # Permission checks
│ │ │ └── next-auth.config.ts # NextAuth configuration
│ │ │
│ │ ├── 📁 database/
│ │ │ ├── prisma.ts # Prisma client instance
│ │ │ └── queries.ts # Common queries
│ │ │
│ │ ├── 📁 validations/
│ │ │ ├── auth.schema.ts # Zod schemas for auth
│ │ │ ├── user.schema.ts
│ │ │ └── project.schema.ts
│ │ │
│ │ ├── utils.ts # General utilities
│ │ ├── constants.ts # App constants
│ │ ├── cn.ts # Class name utility (clsx + tailwind-merge)
│ │ └── format.ts # Formatting utilities (dates, numbers)
│ │
│ ├── 📁 hooks/ # Custom React hooks
│ │ ├── use-auth.ts
│ │ ├── use-media-query.ts
│ │ ├── use-debounce.ts
│ │ ├── use-local-storage.ts
│ │ ├── use-toast.ts
│ │ └── use-window-size.ts
│ │
│ ├── 📁 providers/ # React Context providers
│ │ ├── theme-provider.tsx # Dark/light theme
│ │ ├── auth-provider.tsx # Auth context
│ │ ├── query-provider.tsx # React Query
│ │ └── toast-provider.tsx # Toast notifications
│ │
│ ├── 📁 types/ # TypeScript types
│ │ ├── index.ts # Re-export all types
│ │ ├── api.ts # API response types
│ │ ├── database.ts # Database types
│ │ ├── user.ts
│ │ └── project.ts
│ │
│ ├── 📁 config/ # Configuration files
│ │ ├── site.ts # Site metadata (name, description, etc.)
│ │ ├── navigation.ts # Navigation structure
│ │ ├── env.ts # Validated environment variables
│ │ └── constants.ts # App-wide constants
│ │
│ ├── 📁 styles/ # Global styles
│ │ ├── globals.css # Global CSS + Tailwind directives
│ │ └── variables.css # CSS variables
│ │
│ ├── 📁 actions/ # Server Actions
│ │ ├── auth-actions.ts
│ │ ├── user-actions.ts
│ │ └── project-actions.ts
│ │
│ └── middleware.ts # Next.js middleware (auth, redirects)
│
├── 📁 prisma/ # Database (Prisma)
│ ├── schema.prisma
│ ├── seed.ts
│ └── migrations/
│
├── 📁 tests/ # Tests
│ ├── unit/
│ ├── integration/
│ └── e2e/
│
├── .env # Environment variables (gitignored)
├── .env.local # Local environment variables
├── .env.example # Example environment variables
├── .eslintrc.json # ESLint configuration
├── .prettierrc # Prettier configuration
├── .gitignore
├── next.config.mjs # Next.js configuration
├── tailwind.config.ts # Tailwind CSS configuration
├── tsconfig.json # TypeScript configuration
├── package.json
├── pnpm-lock.yaml # or package-lock.json, yarn.lock
└── README.md
```

---

## 🏗️ Architecture Patterns

### 1. App Router Structure

```typescript
// app/layout.tsx - Root Layout
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/providers/theme-provider";
import { AuthProvider } from "@/providers/auth-provider";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "My App",
  description: "App description",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>
          <AuthProvider>{children}</AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
```

### 2. Server Components (Default)

```typescript
// app/dashboard/page.tsx
import { getProjects } from "@/lib/api/projects";
import { ProjectList } from "@/components/projects/project-list";

export default async function DashboardPage() {
  // Fetch data directly in Server Component
  const projects = await getProjects();

  return (
    <div>
      <h1>Dashboard</h1>
      <ProjectList projects={projects} />
    </div>
  );
}
```

### 3. Client Components (Interactive)

```typescript
// components/forms/login-form.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (result?.ok) {
      router.push("/dashboard");
    }
  };

  return <form onSubmit={handleSubmit}>{/* Form fields */}</form>;
}
```

### 4. API Routes

```typescript
// app/api/users/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/database/prisma";
import { UserSchema } from "@/lib/validations/user.schema";

export async function GET(request: NextRequest) {
  const session = await getServerSession();

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const users = await prisma.user.findMany();
  return NextResponse.json(users);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validated = UserSchema.parse(body);

    const user = await prisma.user.create({
      data: validated,
    });

    return NextResponse.json(user, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }
}
```

### 5. Server Actions

```typescript
// actions/user-actions.ts
"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/database/prisma";
import { UserSchema } from "@/lib/validations/user.schema";

export async function createUser(formData: FormData) {
  const validated = UserSchema.parse({
    name: formData.get("name"),
    email: formData.get("email"),
  });

  const user = await prisma.user.create({
    data: validated,
  });

  revalidatePath("/dashboard/users");
  redirect(`/dashboard/users/${user.id}`);
}

export async function updateUser(id: string, formData: FormData) {
  const validated = UserSchema.parse({
    name: formData.get("name"),
    email: formData.get("email"),
  });

  await prisma.user.update({
    where: { id },
    data: validated,
  });

  revalidatePath("/dashboard/users");
}
```

### 6. Middleware (Auth & Redirects)

```typescript
// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

export async function middleware(request: NextRequest) {
  const token = await getToken({ req: request });
  const isAuth = !!token;
  const isAuthPage = request.nextUrl.pathname.startsWith("/signin");
  const isDashboard = request.nextUrl.pathname.startsWith("/dashboard");

  if (isAuthPage) {
    if (isAuth) {
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }
    return null;
  }

  if (isDashboard && !isAuth) {
    return NextResponse.redirect(new URL("/signin", request.url));
  }

  return null;
}

export const config = {
  matcher: ["/dashboard/:path*", "/signin", "/signup"],
};
```

### 7. Environment Variables Configuration

```typescript
// config/env.ts
import { z } from "zod";

const envSchema = z.object({
  // Database
  DATABASE_URL: z.string().url(),

  // Auth
  NEXTAUTH_SECRET: z.string().min(32),
  NEXTAUTH_URL: z.string().url(),

  // OAuth
  GOOGLE_CLIENT_ID: z.string().optional(),
  GOOGLE_CLIENT_SECRET: z.string().optional(),

  // API Keys
  API_KEY: z.string().min(1),

  // Public
  NEXT_PUBLIC_APP_URL: z.string().url(),
  NEXT_PUBLIC_API_URL: z.string().url(),
});

export const env = envSchema.parse(process.env);
```

### 8. Database Client (Prisma)

```typescript
// lib/database/prisma.ts
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: ["query", "error", "warn"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
```

### 9. Validation Schemas (Zod)

```typescript
// lib/validations/user.schema.ts
import { z } from "zod";

export const UserSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1, "Password is required"),
});

export type User = z.infer<typeof UserSchema>;
export type LoginInput = z.infer<typeof LoginSchema>;
```

### 10. Custom Hooks

```typescript
// hooks/use-auth.ts
"use client";

import { useSession } from "next-auth/react";

export function useAuth() {
  const { data: session, status } = useSession();

  return {
    user: session?.user,
    isLoading: status === "loading",
    isAuthenticated: status === "authenticated",
  };
}
```

### 11. API Client Setup

```typescript
// lib/api/client.ts
import axios from "axios";

export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized
    }
    return Promise.reject(error);
  }
);
```

---

## 📝 Best Practices

### Component Organization

```typescript
// components/ui/button.tsx
import { cn } from "@/lib/cn";
import { ButtonHTMLAttributes, forwardRef } from "react";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "rounded-md font-medium transition-colors",
          {
            "bg-blue-600 text-white hover:bg-blue-700": variant === "default",
            "border border-gray-300 hover:bg-gray-100": variant === "outline",
            "hover:bg-gray-100": variant === "ghost",
          },
          {
            "px-3 py-1.5 text-sm": size === "sm",
            "px-4 py-2 text-base": size === "md",
            "px-6 py-3 text-lg": size === "lg",
          },
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";
```

### Error Handling

```typescript
// app/dashboard/error.tsx
"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h2 className="text-2xl font-bold mb-4">Something went wrong!</h2>
      <Button onClick={reset}>Try again</Button>
    </div>
  );
}
```

### Loading States

```typescript
// app/dashboard/loading.tsx
export default function Loading() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900" />
    </div>
  );
}
```

### Type Safety

```typescript
// types/api.ts
export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ApiError {
  message: string;
  code: string;
  details?: Record<string, string[]>;
}
```

---

## 🚀 Performance Optimization

### Image Optimization

```typescript
import Image from "next/image";

export function ProductImage({ src, alt }: { src: string; alt: string }) {
  return (
    <Image
      src={src}
      alt={alt}
      width={600}
      height={400}
      sizes="(max-width: 768px) 100vw, 600px"
      priority={false}
      placeholder="blur"
      blurDataURL="data:image/jpeg..."
    />
  );
}
```

### Dynamic Imports

```typescript
import dynamic from "next/dynamic";

const Chart = dynamic(() => import("@/components/charts/line-chart"), {
  loading: () => <p>Loading chart...</p>,
  ssr: false,
});
```

### Metadata & SEO

```typescript
// app/blog/[slug]/page.tsx
import { Metadata } from "next";

export async function generateMetadata({ params }): Promise<Metadata> {
  const post = await getPost(params.slug);

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.coverImage],
    },
  };
}
```

---

## 🧪 Testing Structure

```typescript
// tests/unit/components/Button.test.tsx
import { render, screen } from "@testing-library/react";
import { Button } from "@/components/ui/button";

describe("Button", () => {
  it("renders with default variant", () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText("Click me")).toBeInTheDocument();
  });

  it("applies variant classes", () => {
    render(<Button variant="outline">Click me</Button>);
    const button = screen.getByText("Click me");
    expect(button).toHaveClass("border");
  });
});
```

---

## 📦 Key Dependencies

```json
{
  "dependencies": {
    "next": "^14.0.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "@prisma/client": "^5.0.0",
    "next-auth": "^4.24.0",
    "zod": "^3.22.0",
    "axios": "^1.6.0",
    "tailwindcss": "^3.4.0",
    "clsx": "^2.1.0",
    "tailwind-merge": "^2.2.0"
  },
  "devDependencies": {
    "@types/node": "^20.0.0",
    "@types/react": "^18.2.0",
    "typescript": "^5.3.0",
    "prisma": "^5.0.0",
    "eslint": "^8.0.0",
    "prettier": "^3.2.0"
  }
}
```

---

## 🎯 Decision Matrix

| Feature          | Small App (< 10 pages) | Medium App (10-30 pages) | Large App (30+ pages)  |
| ---------------- | ---------------------- | ------------------------ | ---------------------- |
| Structure        | Flat components/       | Mixed                    | Feature-based          |
| State Management | useState + Context     | Zustand                  | Zustand + Server State |
| Forms            | React Hook Form        | React Hook Form + Zod    | Same + Server Actions  |
| API Layer        | Direct fetch           | API client wrapper       | Full service layer     |
| Testing          | Essential only         | Unit + Integration       | Full coverage          |

This architecture scales from prototype to production and supports teams of any size.
