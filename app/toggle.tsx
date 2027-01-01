"use client";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";

export default function Toggle({ label }: { label: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button className="icon" aria-label={label}
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}>
      <Sun className="only-dark" size={20} />
      <Moon className="only-light" size={20} />
    </button>
  );
}
