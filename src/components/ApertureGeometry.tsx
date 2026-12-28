/**
 * Restrained angular geometric compositions inspired by the APERTURE logo's
 * diagonal light planes — never modifying or duplicating the logo itself.
 */

export function HeroApertureComposition() {
  return (
    <div className="relative mx-auto w-full max-w-[460px] lg:max-w-none" aria-hidden="true">
      <svg
        viewBox="0 0 520 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-full overflow-visible"
      >
        {/* Architectural hairline grid lines */}
        <line x1="28" y1="60" x2="492" y2="60" stroke="#F7F6F0" strokeOpacity="0.12" strokeWidth="1" />
        <line x1="28" y1="436" x2="492" y2="436" stroke="#F7F6F0" strokeOpacity="0.12" strokeWidth="1" />
        <line x1="90" y1="24" x2="90" y2="472" stroke="#F7F6F0" strokeOpacity="0.09" strokeWidth="1" />
        <line x1="432" y1="24" x2="432" y2="472" stroke="#F7F6F0" strokeOpacity="0.09" strokeWidth="1" />

        {/* Deep structural navy facet */}
        <polygon points="90,436 266,84 328,208 206,436" fill="#15253B" />

        {/* Secondary slate-navy plane */}
        <polygon points="266,84 432,436 332,436 218,196" fill="#2A466D" />

        {/* Primary vivid violet beam cutting diagonally upward */}
        <polygon points="282,42 368,238 308,218 250,96" fill="#8075F5" />
        <polygon points="308,218 378,242 468,436 392,436" fill="#8075F5" />

        {/* Inner light aperture opening */}
        <polygon points="248,212 316,356 184,356" fill="#F7F6F0" fillOpacity="0.96" />

        {/* Precision violet accent inlay */}
        <polygon points="184,264 218,264 190,322 158,322" fill="#6254E3" />

        {/* Sharp lime light-bar slicing across the composition */}
        <polygon points="62,368 352,368 332,394 42,394" fill="#D7F688" />

        {/* Lower dark grounding anchor triangle */}
        <polygon points="316,356 392,436 248,436" fill="#15253B" />

        {/* Subtle violet base counterweight */}
        <polygon points="42,408 192,408 156,456 8,456" fill="#8075F5" fillOpacity="0.92" />

        {/* Right architectural stroke accent */}
        <line x1="282" y1="42" x2="492" y2="42" stroke="#D7F688" strokeWidth="2" />
        <line x1="392" y1="436" x2="492" y2="436" stroke="#8075F5" strokeWidth="2" />
      </svg>

      <div className="mt-5 flex items-center justify-between border-t border-offwhite/15 pt-4 text-[13px] tracking-[0.03em] text-offwhite/75">
        <span className="font-medium text-offwhite">Learn beyond</span>
        <span>your current horizon.</span>
      </div>
    </div>
  );
}

export function SubpageGeometryAccent() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute right-0 bottom-0 hidden h-full w-[340px] overflow-hidden md:block"
    >
      <svg
        viewBox="0 0 340 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        preserveAspectRatio="xMaxYMax slice"
      >
        <polygon points="150,320 278,44 340,174 268,320" fill="#2A466D" fillOpacity="0.7" />
        <polygon points="214,320 318,96 340,142 258,320" fill="#8075F5" fillOpacity="0.88" />
        <polygon points="110,278 340,278 340,290 100,290" fill="#D7F688" />
        <line x1="90" y1="320" x2="238" y2="0" stroke="#F7F6F0" strokeOpacity="0.16" strokeWidth="1" />
      </svg>
    </div>
  );
}
