
import React from 'react';

export const UserIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path
      fillRule="evenodd"
      d="M7.5 6a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM3.751 20.105a8.25 8.25 0 0 1 16.498 0 .75.75 0 0 1-.437.695A18.683 18.683 0 0 1 12 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 0 1-.437-.695Z"
      clipRule="evenodd"
    />
  </svg>
);

export const AiIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
        <path d="M12.75 2.25a.75.75 0 0 0-1.5 0v5.512c0 .54-.236 1.054-.65 1.432l-1.31 1.18a.75.75 0 0 1-1.1-.994l.824-.916a1.5 1.5 0 0 0 .436-.918V6.75a.75.75 0 0 0-1.5 0v1.988a3 3 0 0 1-.872 2.106l-.823.916a.75.75 0 0 0 1.1 1.028l1.31-1.18a3 3 0 0 1 1.95-1.07v3.416a3.002 3.002 0 0 1-1.733 2.723l-1.18 1.31a.75.75 0 1 0 1.028 1.1l.916-.823a3 3 0 0 1 2.106-.872h1.988a3 3 0 0 1 2.106.872l.916.823a.75.75 0 1 0 1.028-1.1l-1.18-1.31a3 3 0 0 1-1.733-2.723v-3.416a3 3 0 0 1 1.95 1.07l1.31 1.18a.75.75 0 1 0 1.1-1.028l-.824-.916a3 3 0 0 1-.872-2.106V6.75a.75.75 0 0 0-1.5 0v2.052a1.5 1.5 0 0 0 .436.918l.824.916a.75.75 0 0 1-1.1.994l-1.31-1.18a3 3 0 0 1-.65-1.432V2.25Z" />
    </svg>
);

export const SendIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M3.478 2.404a.75.75 0 0 0-.926.941l2.432 7.905H13.5a.75.75 0 0 1 0 1.5H4.984l-2.432 7.905a.75.75 0 0 0 .926.94 60.519 60.519 0 0 0 18.445-8.986.75.75 0 0 0 0-1.218A60.517 60.517 0 0 0 3.478 2.404Z" />
  </svg>
);

export const SpinnerIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    className={`animate-spin ${className}`}
  >
    <circle
      className="opacity-25"
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="4"
    ></circle>
    <path
      className="opacity-75"
      fill="currentColor"
      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
    ></path>
  </svg>
);
