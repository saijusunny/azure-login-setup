import "../styles/globals.css";
import NavigationClient from "../components/layout/Sidebar";
import AuthSessionProvider from "../providers/SessionProvider";

export const metadata = {
  title: "My App",
  description: "Next.js with Azure AD Authentication",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50">
        <AuthSessionProvider>
          <NavigationClient>
            {children}
          </NavigationClient>
        </AuthSessionProvider>
      </body>
    </html>
  );
}