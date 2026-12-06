"use client";

interface SketchProps {
  className?: string;
}

/**
 * Original monogram mark for Takiza inspired by the Japanese kanji 国 (Kuni):
 * A slender hand-sketched enclosure (囗) framing a refined non-bold "T".
 */
export function TakizaLogo({ className = "" }: SketchProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" className={className}>
      {/* Outer kunigamae-style sketched square enclosure (囗) with subtle kanji feet */}
      <path
        d="M5.5 5.8 C5.3 13 5.4 20 5.6 27.2"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M5.5 6.4 C12.5 5.8 19.5 5.7 26.2 6.2 C26.4 13.2 26.3 20.2 26.1 27.2"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5.6 25.4 C12.5 25.8 19.5 25.7 26.1 25.3"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      {/* Slender, non-bold inner T */}
      <path
        d="M10.4 11.8 C14 11.4 18 11.4 21.6 11.7"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M16 11.6 C15.9 15.2 15.9 18.8 16 21.8"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Bold hand-drawn Notion-style ink underline
 */
export function SketchUnderline({ className = "" }: SketchProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 260 18"
      fill="none"
      className={className}
      preserveAspectRatio="none"
    >
      <path
        d="M3 12C62 4.5 152 3 257 9.5"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M24 15.2C96 10.2 182 9.8 242 13.4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.5"
      />
    </svg>
  );
}

/**
 * Bold Notion-style character illustration: developer at desk with headphones, laptop, mug & lightbulb
 */
export function SketchDeveloperScene({ className = "" }: SketchProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 320 156" fill="none" className={className}>
      {/* Floating lightbulb idea doodle (left) */}
      <g>
        <path
          d="M52 46C52 39.5 57 34.5 63.5 34.5C70 34.5 75 39.5 75 46C75 50.2 72.5 53 70.5 56C69.5 57.5 69 59 69 60.5H58C58 59 57.5 57.5 56.5 56C54.5 53 52 50.2 52 46Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
          className="fill-white dark:fill-[#141414]"
        />
        <path d="M59.5 64H67.5M61 67.5H66" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path
          d="M63.5 25V29M46 31L49 34M81 31L78 34M42 46H46M81 46H85"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </g>

      {/* Notion-style character (head, hair, glasses, hoodie shoulders) behind laptop */}
      <g>
        {/* Solid black Notion-style hair */}
        <path
          d="M142 46C142 30 154 22 169 23C183 24 191 34 190 48C186 43 179 40 170 40C160 40 150 43 142 46Z"
          fill="currentColor"
        />
        {/* Head outline */}
        <path
          d="M145 45C144 58 151 71 165 71C179 71 187 59 187 46"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          className="fill-white dark:fill-[#141414]"
        />
        {/* Minimal glasses & eyes */}
        <circle cx="158" cy="52" r="5" stroke="currentColor" strokeWidth="1.8" className="fill-white dark:fill-[#141414]" />
        <circle cx="173" cy="52" r="5" stroke="currentColor" strokeWidth="1.8" className="fill-white dark:fill-[#141414]" />
        <path d="M163 52H168" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="158.5" cy="52" r="1.4" fill="currentColor" />
        <circle cx="173.5" cy="52" r="1.4" fill="currentColor" />
        {/* Calm smile */}
        <path d="M162 62C164.5 64 167.5 64 170 62" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        {/* Headphone earcup */}
        <path
          d="M142 48C138.5 48 137 51 137 54.5C137 58 139 60.5 142.5 60.5"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M189 48C192.5 48 194 51 194 54.5C194 58 192 60.5 188.5 60.5"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path d="M141 47C141 25 152 17 166 17C180 17 190 26 190 47" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />

        {/* Hoodie / torso (solid ink fill like classic Notion characters) */}
        <path
          d="M126 112C128 88 142 78 165 78C188 78 202 88 204 112"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* White collar accent */}
        <path d="M158 78L165 88L172 78" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="dark:stroke-[#141414]" />
      </g>

      {/* Open Laptop in front of character */}
      <g>
        <path
          d="M114 134L120 88C120.5 85 123 83 126 83H204C207 83 209.5 85 210 88L216 134"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinejoin="round"
          className="fill-white dark:fill-[#141414]"
        />
        {/* Takiza kunigamae-T emblem on laptop lid */}
        <g transform="translate(154, 99) scale(0.6875)">
          <path
            d="M5.5 5.8 C5.3 13 5.4 20 5.6 27.2"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M5.5 6.4 C12.5 5.8 19.5 5.7 26.2 6.2 C26.4 13.2 26.3 20.2 26.1 27.2"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5.6 25.4 C12.5 25.8 19.5 25.7 26.1 25.3"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M10.4 11.8 C14 11.4 18 11.4 21.6 11.7"
            stroke="currentColor"
            strokeWidth="2.0"
            strokeLinecap="round"
          />
          <path
            d="M16 11.6 C15.9 15.2 15.9 18.8 16 21.8"
            stroke="currentColor"
            strokeWidth="2.0"
            strokeLinecap="round"
          />
        </g>
        {/* Laptop base */}
        <path
          d="M98 134H232L236 140H94L98 134Z"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </g>

      {/* Potted plant (left side of desk) */}
      <g>
        <path
          d="M42 139L38 114H62L58 139H42Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
          className="fill-white dark:fill-[#141414]"
        />
        <path d="M36 114H64" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M50 114V92" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path
          d="M50 105C40 103 36 96 39 90C45 90 49 96 50 105Z"
          fill="currentColor"
        />
        <path
          d="M50 99C60 96 64 89 61 83C55 84 51 90 50 99Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
          className="fill-white dark:fill-[#141414]"
        />
      </g>

      {/* Coffee mug & stacked books (right side) */}
      <g>
        {/* Book stack */}
        <rect
          x="248"
          y="128"
          width="48"
          height="11"
          rx="2"
          stroke="currentColor"
          strokeWidth="2"
          className="fill-white dark:fill-[#141414]"
        />
        <path d="M254 133.5H286" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" opacity="0.5" />
        {/* Mug on top of book */}
        <path
          d="M258 104H284L282.5 127.5H259.5L258 104Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
          className="fill-white dark:fill-[#141414]"
        />
        <path d="M284 108C290 108 292 112 292 116C292 120 289.5 123 283 123" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M266 96C264.5 92 268 88.5 266.5 84.5M275 95C273.5 91 277 87.5 275.5 83.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity="0.6" />
      </g>

      {/* Desk ground line */}
      <path d="M16 141C104 139.5 212 140.2 304 141.2" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M44 148C128 147.2 198 147.6 276 148.2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.3" />
    </svg>
  );
}

/**
 * Project Illustration 1: deslop-id (fountain pen crossing out sloppy lines on paper)
 */
export function SketchProjectDeslop({ className = "" }: SketchProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 180 72" fill="none" className={className}>
      {/* Document sheet */}
      <rect
        x="24"
        y="10"
        width="74"
        height="54"
        rx="5"
        stroke="currentColor"
        strokeWidth="2"
        className="fill-white dark:fill-[#141414]"
      />
      {/* Text lines — one crossed out like proofreading */}
      <path d="M35 23H84" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" opacity="0.35" />
      <path d="M34 25L68 21" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M35 35H86M35 45H76M35 54H62" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      {/* Bold Notion fountain pen */}
      <path
        d="M116 49L146 15L156 24L126 58L110 62L116 49Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
        className="fill-white dark:fill-[#141414]"
      />
      <path d="M140 22L150 31" stroke="currentColor" strokeWidth="2" />
      <path d="M110 62L117 51L124 57L110 62Z" fill="currentColor" />
      {/* Small clean check sparkle */}
      <path d="M108 16L113 21L123 11" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Project Illustration 2: Paddy Disease Classifier (botanical leaf + magnifying lens)
 */
export function SketchProjectPaddy({ className = "" }: SketchProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 180 72" fill="none" className={className}>
      {/* Rice leaf stalks */}
      <path d="M44 62C46 42 56 26 76 14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path
        d="M52 48C38 42 32 32 35 22C46 24 52 34 52 48Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
        className="fill-white dark:fill-[#141414]"
      />
      <path
        d="M60 36C72 32 82 36 86 44C76 48 66 44 60 36Z"
        fill="currentColor"
      />
      {/* Magnifying glass / CNN scan */}
      <circle
        cx="118"
        cy="32"
        r="18"
        stroke="currentColor"
        strokeWidth="2.2"
        className="fill-white dark:fill-[#141414]"
      />
      <path d="M131 45L145 59" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
      {/* Neural grid dots inside lens */}
      <circle cx="111" cy="27" r="2" fill="currentColor" />
      <circle cx="125" cy="27" r="2" fill="currentColor" />
      <circle cx="118" cy="38" r="2" fill="currentColor" />
      <path d="M111 27L125 27L118 38L111 27Z" stroke="currentColor" strokeWidth="1.4" opacity="0.65" />
    </svg>
  );
}

/**
 * Project Illustration 3: Village Information Portal (community hall + map pin)
 */
export function SketchProjectVillage({ className = "" }: SketchProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 180 72" fill="none" className={className}>
      {/* Baseline */}
      <path d="M22 60H158" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      {/* Village hall / portal building */}
      <path
        d="M42 60V32L76 14L110 32V60"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinejoin="round"
        className="fill-white dark:fill-[#141414]"
      />
      <path d="M35 34L76 12L117 34" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      {/* Solid door & windows */}
      <rect x="68" y="42" width="16" height="18" rx="2" fill="currentColor" />
      <rect x="50" y="38" width="10" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
      <rect x="92" y="38" width="10" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
      {/* Map pin on right */}
      <path
        d="M138 56C138 56 150 43 150 33C150 26.4 144.6 21 138 21C131.4 21 126 26.4 126 33C126 43 138 56 138 56Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
        className="fill-white dark:fill-[#141414]"
      />
      <circle cx="138" cy="33" r="4" fill="currentColor" />
    </svg>
  );
}

/**
 * Project Illustration 4: Android & Workflow Lab (phone + connected workflow nodes)
 */
export function SketchProjectLab({ className = "" }: SketchProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 180 72" fill="none" className={className}>
      {/* Phone outline */}
      <rect
        x="28"
        y="10"
        width="34"
        height="52"
        rx="6"
        stroke="currentColor"
        strokeWidth="2.1"
        className="fill-white dark:fill-[#141414]"
      />
      <path d="M40 16H50M42 56H48" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <rect x="35" y="24" width="20" height="14" rx="2" fill="currentColor" />
      <path d="M35 45H55" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity="0.6" />

      {/* Connecting curved workflow arrows */}
      <path d="M68 36C79 36 82 22 95 22" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="3 3" />
      <path d="M68 36C79 36 82 50 95 50" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />

      {/* Workflow nodes */}
      <rect x="98" y="12" width="28" height="20" rx="5" stroke="currentColor" strokeWidth="2" className="fill-white dark:fill-[#141414]" />
      <rect x="98" y="40" width="28" height="20" rx="5" fill="currentColor" />
      <path d="M126 22H144M126 50H144" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="149" cy="36" r="10" stroke="currentColor" strokeWidth="2" className="fill-white dark:fill-[#141414]" />
      <path d="M145 36L148 39L154 33" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Curved hand-drawn annotation arrow pointing down toward interactive blocks
 */
export function SketchArrowDown({ className = "" }: SketchProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 42 26" fill="none" className={className}>
      <path d="M4 5C17 4 28 8 31 20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M25 17L31.4 21.2L35 14.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Small sketchy browser window icon
 */
export function SketchWindowIcon({ className = "" }: SketchProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 30 24" fill="none" className={className}>
      <rect x="2.5" y="2.5" width="25" height="19" rx="3.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M3 8H27" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="6.8" cy="5.3" r="1" fill="currentColor" />
      <circle cx="10.2" cy="5.3" r="1" fill="currentColor" />
      <path d="M9 13L12 15.5L9 18M15 17.5H20" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Sketchy briefcase/signal icon for Experience section
 */
export function SketchBriefcaseIcon({ className = "" }: SketchProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 28 24" fill="none" className={className}>
      <rect x="3" y="7" width="22" height="14.5" rx="3" stroke="currentColor" strokeWidth="1.8" />
      <path d="M10 7V4.8C10 3.8 10.8 3 11.8 3H16.2C17.2 3 18 3.8 18 4.8V7" stroke="currentColor" strokeWidth="1.8" />
      <path d="M3.5 13H24.5" stroke="currentColor" strokeWidth="1.6" />
      <rect x="12" y="11" width="4" height="4" rx="1" fill="currentColor" />
    </svg>
  );
}

/**
 * Sketchy spiral notebook icon for About section
 */
export function SketchNotebookIcon({ className = "" }: SketchProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 26 26" fill="none" className={className}>
      <rect x="6" y="3" width="16" height="20" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M3.5 8H7.5M3.5 13H7.5M3.5 18H7.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M10.5 9.5H18M10.5 13.5H17M10.5 17.5H15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}

/**
 * Expressive Notion-style paper plane + dotted flight trail for Contact
 */
export function SketchPaperPlane({ className = "" }: SketchProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 64 36" fill="none" className={className}>
      <path
        d="M3 26C13 31 23 26 30 19"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeDasharray="3 4"
        opacity="0.55"
      />
      <path
        d="M32 15L60 4L48 30L40 20.5L32 15Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
        className="fill-white dark:fill-[#141414]"
      />
      <path d="M60 4L40 20.5L39.5 28L44.5 23.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Hand-drawn oval loop around a key stat (GPA 3.72)
 */
export function SketchLoop({ className = "" }: SketchProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 88 38" fill="none" className={className}>
      <path
        d="M14 9C29 2 64 2 78 12C88 19 82 32 61 34C38 37 11 33 6 22C3 14 14 6 28 5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.75"
      />
    </svg>
  );
}
