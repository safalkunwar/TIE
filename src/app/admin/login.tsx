"use client";

import { useState } from "react";
import { loginAdmin } from "./actions";

export default function AdminLoginPage() {
  const [error, setError] = useState("");
  async function handleSubmit(formData: FormData) {
    const res = await loginAdmin(formData);
    if (res?.error) {
      setError(res.error);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8 rounded-2xl bg-white p-10 shadow-xl">
        <div>
          <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-gray-900">
            Admin Login
          </h2>
        </div>

        {error && (
          <div role="alert" className="mb-4 p-3 rounded-md bg-red-50 text-red-600 text-sm">
            {error}
          </div>
        )}

        <form className="mt-8 space-y-6" action={handleSubmit}>
          <div className="-space-y-px rounded-md shadow-sm">
            <div>
              <label htmlFor="password" className="sr-only">Admin Password</label>
              <input
                id="password"
                name="password"
                type="password" autoComplete="current-password"
                required
                className="relative block w-full rounded-md border-0 px-3 py-3 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:z-10 focus:ring-2 focus:ring-inset focus:ring-ocean sm:text-sm sm:leading-6"
                placeholder="Enter Admin Password"
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="flex w-full justify-center rounded-md bg-ocean px-6 py-3 text-sm font-semibold text-white shadow-lg hover:bg-ocean-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean transition-colors"
            >
              Sign in
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}