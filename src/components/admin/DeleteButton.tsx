"use client";

import { useFormStatus } from "react-dom";

export default function DeleteButton({ message, label = "Delete" }: { message: string; label?: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="rounded-md bg-red-50 px-2 py-2 text-xs font-semibold text-red-700 hover:bg-red-100"
      onClick={event => { if (!window.confirm(message)) event.preventDefault(); }}>
      {pending ? "Removing…" : label}
    </button>
  );
}
