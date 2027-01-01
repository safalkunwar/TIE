"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

// Next's same-page links can update the fragment without a hashchange event.
// Use the section in view for both navigation bars, including after Back.
export function useNavigation() {
  const path = usePathname();
  const [section, setSection] = useState("");
  useEffect(() => {
    if (path !== "/") return;
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section[id]"));
    let pending = 0;
    const update = () => {
      pending = 0;
      const marker = Math.max(110, window.innerHeight * 0.32);
      const current = sections.find(section => {
        const rect = section.getBoundingClientRect();
        return rect.top <= marker && rect.bottom > marker;
      });
      setSection(current?.id ?? "");
    };
    const schedule = () => { if (!pending) pending = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(pending);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [path]);

  const current = path.startsWith("/country/") ? "/#destinations"
    : path !== "/" ? path
    : ["globe", "destinations"].includes(section) ? "/#destinations"
    : ["about", "stories"].includes(section) ? "/#" + section
    : "/";
  return { path, current };
}
