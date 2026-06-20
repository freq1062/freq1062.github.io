import { SITE } from "../constants";

/**
 * Simple footer — just a handle and year.
 */
export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] py-8">
      <div className="max-w-[1100px] mx-auto px-6 flex items-center justify-between">
        <span className="mono text-[12px] text-white/25">
          /// {SITE.handle}
        </span>
        <span className="mono text-[12px] text-white/20">
          {new Date().getFullYear()}
        </span>
      </div>
    </footer>
  );
}
