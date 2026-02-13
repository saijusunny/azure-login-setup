"use client";
import { useState } from "react";
import FlashMessage from "@/components/ui/flash/FlashMessage";

export default function RegisterForm() {
  const [flash, setFlash] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    const form = new FormData(e.target);

    const res = await fetch("/register/action", {
      method: "POST",
      body: form,
    });

    const data = await res.json();

    if (!res.ok) {
      setFlash({
        type: "error",
        title: "Validation Error!",
        message: "Please correct the highlighted fields.",
        subMessage: Object.values(data.errors).flat().join(", "),
      });
    } else {
      setFlash({
        type: "success",
        title: "SUCCESS!",
        message: "Registration Completed.",
        subMessage: "You can now log in.",
      });

      e.target.reset();
    }
  }

  return (
    <div className="space-y-4 w-80">

      {/* FLASH MESSAGE */}
      {flash && (
        <FlashMessage
          type={flash.type}
          title={flash.title}
          message={flash.message}
          subMessage={flash.subMessage}
          buttonText="OK"
          onClose={() => setFlash(null)}
        />
      )}

      <form onSubmit={handleSubmit} className="space-y-3">
        <input name="name" placeholder="Enter name" className="border p-2 w-full rounded" />

        <input name="email" placeholder="Enter email" className="border p-2 w-full rounded" />

        <input name="password" type="password" placeholder="Enter password" className="border p-2 w-full rounded" />

        <button className="bg-blue-600 text-white px-4 py-2 rounded w-full" type="submit">
          Register
        </button>
      </form>
    </div>
  );
}
