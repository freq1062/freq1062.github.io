import { useState, useEffect, useCallback } from "react";
import { SITE } from "../constants";

/**
 * Minimal sticky navigation bar — hidden by default.
 * Appears only when the mouse is in the top 64 px of the viewport.
 * Smoothly fades and slides in/out.
 */
export default function NavBar() {
  const [visible, setVisible] = useState(false);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    // Show if cursor is in the top strip, hide otherwise
    setVisible(e.clientY < 64);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setVisible(false);
  }, []);

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [handleMouseMove, handleMouseLeave]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const links = [
    { label: "About",    href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Blog",     href: "#blog" },
    { label: "Contact",  href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 bg-black/60 backdrop-blur-md border-b border-white/[0.06]
                  transition-all duration-300 ease-out
                  ${visible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"}`}
    >
      <div className="max-w-[1100px] mx-auto px-6 h-14 flex items-center justify-between">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="text-[16px] font-[600] text-white/60 hover:text-white transition-colors tracking-tight"
        >
          {SITE.handle}
        </button>

        <div className="flex items-center gap-6">
          {links.map((link) => (
            <button
              key={link.label}
              onClick={() => scrollTo(link.href.replace("#", ""))}
              className="mono text-[12px] uppercase tracking-wider text-white/40 hover:text-white transition-colors"
            >
              {link.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
