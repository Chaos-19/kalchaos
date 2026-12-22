import type { MotifName } from "@/lib/content";

export function Motif({ name }: { name: MotifName }) {
  const common = {
    viewBox: "0 0 64 64",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
  } as const;

  switch (name) {
    case "cast":
      return (
        <svg {...common}>
          <circle cx="32" cy="32" r="26" opacity=".25" />
          <circle cx="32" cy="32" r="18" opacity=".5" />
          <circle cx="32" cy="32" r="10" opacity=".8" />
          <path d="M32 24l7 8-7 8-7-8z" />
          <circle cx="32" cy="6" r="2.4" fill="currentColor" stroke="none" />
          <circle cx="56" cy="40" r="2" fill="currentColor" stroke="none" />
          <circle cx="10" cy="44" r="2" fill="currentColor" stroke="none" />
        </svg>
      );
    case "route":
      return (
        <svg {...common}>
          <path d="M8 50C20 50 26 14 56 14" strokeDasharray="3 4" />
          <circle cx="8" cy="50" r="4" fill="currentColor" stroke="none" />
          <circle cx="56" cy="14" r="4" fill="currentColor" stroke="none" />
          <rect x="26" y="26" width="13" height="9" rx="1.5" />
          <path d="M29.5 26v-3h6v3M32.5 35v5" />
        </svg>
      );
    case "pages":
      return (
        <svg {...common}>
          <rect x="14" y="10" width="32" height="40" rx="2" />
          <path d="M20 18h20M20 24h20M20 30h12" />
          <path d="M28 40l-5 5 5 5" />
          <path d="M36 40l5 5-5 5" />
        </svg>
      );
    case "face":
      return (
        <svg {...common}>
          <g fill="currentColor" stroke="none" opacity=".35">
            <circle cx="14" cy="16" r="2" /><circle cx="28" cy="12" r="2" /><circle cx="44" cy="18" r="2" /><circle cx="52" cy="32" r="2" />
            <circle cx="12" cy="34" r="2" /><circle cx="22" cy="50" r="2" /><circle cx="40" cy="52" r="2" /><circle cx="52" cy="48" r="2" />
          </g>
          <circle cx="30" cy="30" r="5" fill="currentColor" stroke="none" />
          <circle cx="30" cy="30" r="10" />
          <path d="M38 38l10 10" />
          <circle cx="46" cy="22" r="3" />
          <path d="M33 27l10-3" strokeDasharray="2 3" />
        </svg>
      );
    case "trend":
      return (
        <svg {...common}>
          <path d="M8 52h48" opacity=".4" />
          <path d="M10 44l10-8 8 4 12-14 12 6" />
          <circle cx="10" cy="44" r="2.5" fill="currentColor" stroke="none" />
          <circle cx="20" cy="36" r="2.5" fill="currentColor" stroke="none" />
          <circle cx="28" cy="40" r="2.5" fill="currentColor" stroke="none" />
          <circle cx="40" cy="26" r="2.5" fill="currentColor" stroke="none" />
          <circle cx="52" cy="32" r="2.5" fill="currentColor" stroke="none" />
          <path d="M44 18l12 4-6 10" strokeDasharray="3 4" opacity=".6" />
        </svg>
      );
    case "daily":
      return (
        <svg {...common}>
          <rect x="10" y="12" width="44" height="40" rx="3" />
          <path d="M10 24h44" />
          <g fill="currentColor" stroke="none" opacity=".35">
            <rect x="17" y="31" width="6" height="6" /><rect x="27" y="31" width="6" height="6" /><rect x="37" y="31" width="6" height="6" />
            <rect x="17" y="41" width="6" height="6" /><rect x="27" y="41" width="6" height="6" />
          </g>
          <rect x="37" y="41" width="6" height="6" fill="currentColor" stroke="none" />
        </svg>
      );
    case "video":
      return (
        <svg {...common}>
          <rect x="12" y="14" width="40" height="26" rx="3" />
          <path d="M28 21l9 6-9 6z" fill="currentColor" stroke="none" />
          <path d="M32 44v8M24 56h16" />
        </svg>
      );
    case "code":
      return (
        <svg {...common}>
          <path d="M22 12L10 32l12 20" />
          <path d="M42 12l12 20-12 20" />
          <path d="M34 18l-4 28" opacity=".45" />
          <rect x="46" y="40" width="8" height="8" fill="currentColor" stroke="none" />
        </svg>
      );
  }
}
