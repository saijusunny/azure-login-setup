"use client";

import { signIn } from "next-auth/react";

export default function SignInPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-10 rounded-xl shadow-xl w-full max-w-md text-center">
        <h1 className="text-3xl font-bold mb-4">Welcome 👋</h1>
        <p className="text-gray-600 mb-6">Choose a login method</p>

        {/* Microsoft Login */}
        <button
          onClick={() => signIn("azure-ad", { callbackUrl: "/" })}
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700"
        >
          Sign in with Microsoft
        </button>

        {/* Google (Through Azure) */}
        <button
          onClick={() => signIn("azure-ad", { domain_hint: "google.com" })}
          className="mt-3 w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700"
        >
          Sign in with Google
        </button>

        {/* GitHub (Through Azure) */}
        <button
          onClick={() => signIn("azure-ad", { domain_hint: "github.com" })}
          className="mt-3 w-full bg-gray-900 text-white py-3 rounded-lg font-semibold hover:bg-gray-800"
        >
          Sign in with GitHub
        </button>
      </div>
    </div>
  );
}
