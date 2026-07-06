export function GoogleButton({
  onClick,
  disabled,
}: {
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="flex w-full items-center justify-center gap-2 rounded-md border border-border bg-background px-3.5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-ink-600 disabled:cursor-not-allowed disabled:opacity-60"
    >
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>
        <path
          fill="#4285F4"
          d="M15.68 8.18c0-.58-.05-1.13-.15-1.68H8v3.18h4.3a3.68 3.68 0 0 1-1.6 2.42v2h2.58c1.5-1.39 2.4-3.43 2.4-5.92Z"
        />
        <path
          fill="#34A853"
          d="M8 16c2.16 0 3.97-.71 5.29-1.93l-2.58-2c-.72.48-1.63.77-2.71.77-2.08 0-3.85-1.41-4.48-3.3H.86v2.07A8 8 0 0 0 8 16Z"
        />
        <path
          fill="#FBBC05"
          d="M3.52 9.53A4.8 4.8 0 0 1 3.27 8c0-.53.09-1.05.25-1.53V4.4H.86a8 8 0 0 0 0 7.2l2.66-2.07Z"
        />
        <path
          fill="#EA4335"
          d="M8 3.18c1.18 0 2.23.4 3.06 1.2l2.29-2.29A7.9 7.9 0 0 0 8 0 8 8 0 0 0 .86 4.4l2.66 2.07C4.15 4.59 5.92 3.18 8 3.18Z"
        />
      </svg>
      Continue with Google
    </button>
  );
}
