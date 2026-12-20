"use client";

export function LocaleToggle() {
  function toggle() {
    const match = document.cookie.match(/(?:^|;\s*)ia_locale=(en|es)/);
    const next = match?.[1] === "en" ? "es" : "en";
    document.cookie = `ia_locale=${next}; path=/; max-age=31536000; samesite=lax`;
    window.location.reload();
  }

  return (
    <button type="button" className="locale-toggle" onClick={toggle}>
      ES/EN
    </button>
  );
}