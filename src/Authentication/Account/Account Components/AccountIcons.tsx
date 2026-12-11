import type { BadgeIconKind, ProfileTab, StatIconKind } from "./accountData";

export const StatIcon = ({ kind }: { kind: StatIconKind }) => {
  switch (kind) {
    case "trail":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 17l5-5 4 4 7-9" />
          <circle cx="20" cy="7" r="2" />
        </svg>
      );
    case "compass":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <polygon points="10,10 15.5,8.5 14,14 8.5,15.5" />
        </svg>
      );
    case "star":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7.5l1.4 2.9 3.1.4-2.2 2.2.5 3.1-2.8-1.5-2.8 1.5.5-3.1-2.2-2.2 3.1-.4z" />
        </svg>
      );
    case "chat":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 5h16v11H8l-4 4V5z" />
          <path d="M8 9h8M8 12h5" />
        </svg>
      );
  }
};

export const BadgeGlyph = ({ kind }: { kind: BadgeIconKind }) => {
  switch (kind) {
    case "mountain":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 19l6.5-11 4.5 7 3-4.5L21 19H3z" />
        </svg>
      );
    case "temple":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 9h16M6 9v9M10 9v9M14 9v9M18 9v9M3 18h18M12 4l8 5H4l8-5z" />
        </svg>
      );
    case "leaf":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19 5c-7 0-12 4-12 11 0 1.2.3 2.2.8 3 4.8 0 11.2-3.5 11.2-14z" />
          <path d="M7 19c2-3.5 5-6 9-8" />
        </svg>
      );
    case "wave":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 10c2.5-2 4.5-2 7 0s4.5 2 7 0 2.5-1.5 4-1" />
          <path d="M3 15c2.5-2 4.5-2 7 0s4.5 2 7 0 2.5-1.5 4-1" />
        </svg>
      );
  }
};

export const TabIcon = ({ id }: { id: ProfileTab }) => {
  switch (id) {
    case "overview":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" />
          <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" />
          <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" />
          <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" />
        </svg>
      );
    case "account":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="8" r="3.5" />
          <path d="M5 19c1.5-3.2 4-4.8 7-4.8s5.5 1.6 7 4.8" />
        </svg>
      );
    case "wallet":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="6" width="18" height="12" rx="2.5" />
          <path d="M15 12h6" />
        </svg>
      );
    case "saved":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 19.5s-7-4.4-7-9.8A4.2 4.2 0 0 1 12 6.8a4.2 4.2 0 0 1 7 2.9c0 5.4-7 9.8-7 9.8z" />
        </svg>
      );
    case "badges":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="9" r="5" />
          <path d="M9 13.5L8 20l4-2 4 2-1-6.5" />
        </svg>
      );
    case "preferences":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 7h10M18 7h2M4 12h4M12 12h8M4 17h12M19 17h1" />
          <circle cx="16" cy="7" r="2" />
          <circle cx="10" cy="12" r="2" />
          <circle cx="17" cy="17" r="2" />
        </svg>
      );
  }
};
