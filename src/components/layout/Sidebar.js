"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useSession, signIn, signOut } from "next-auth/react";

export default function Sidebar({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();
  const { data: session, status } = useSession();

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const navItems = [
    { href: '/', label: 'Home', icon: '🏠' },
    { href: '/blog', label: 'Blog', icon: '🏠' },
    { href: '/fullcomponent', label: 'Full Component', icon: '🏠' },
    { href: '/fetching', label: 'Fetching', icon: '🏠' },
    { href: '/register', label: 'Register', icon: '🏠' },
   
  ];

  const isActive = (href) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  // Show loading state
  if (status === "loading") {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  // Redirect to sign in if not authenticated
  if (status === "unauthenticated") {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full text-center">
          <h1 className="text-3xl font-bold mb-4 text-gray-900">Welcome</h1>
          <p className="text-gray-600 mb-6">Please sign in to continue</p>
          <button
            onClick={() => signIn("azure-ad")}
            className="w-full bg-black text-white py-3 px-6 rounded-lg hover:bg-gray-800 transition-colors font-semibold"
          >
            Sign in with Microsoft
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Top Navbar */}
      <nav className="bg-black text-white fixed top-0 left-0 right-0 z-50 shadow-lg">
        <div className="flex items-center justify-between px-4 py-3">
          {/* Menu Toggle Button */}
          <button
            onClick={toggleSidebar}
            className="text-white hover:bg-gray-800 p-2 rounded lg:hidden"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          {/* Brand/Logo */}
          <Link href="/" className="text-xl font-bold hover:text-gray-300">
            My App
          </Link>

          {/* Right Side - User Info & Logout */}
          <div className="flex items-center gap-4">
            <span className="hidden md:block text-sm">
              {session?.user?.name || session?.user?.email}
            </span>
            <div className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center font-semibold">
              {session?.user?.name?.[0]?.toUpperCase() || 'U'}
            </div>
            <button
              onClick={() => signOut()}
              className="bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded text-sm"
            >
              Sign Out
            </button>
          </div>
        </div>
      </nav>

      {/* Sidebar Overlay (mobile) */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full bg-white border-r border-gray-200 z-40 transition-transform duration-300 ease-in-out ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 lg:top-[57px] w-64`}
      >
        {/* Mobile Close Button */}
        <div className="lg:hidden flex justify-between items-center p-4 border-b border-gray-200">
          <span className="font-bold text-lg">Menu</span>
          <button
            onClick={toggleSidebar}
            className="text-gray-600 hover:text-black"
            aria-label="Close menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="p-4">
          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    isActive(item.href)
                      ? 'bg-black text-white font-semibold'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <span className="text-xl">{item.icon}</span>
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="pt-16 lg:pl-64 min-h-screen">
        <div className="p-6 lg:p-10 bg-gray-50 min-h-screen">
          {children}
        </div>
      </main>
    </>
  );
}
