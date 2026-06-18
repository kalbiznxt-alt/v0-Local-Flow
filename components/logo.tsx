export function Logo({ className }: { className?: string }) {
  return (
    <span className={className}>
      <span className="flex items-center gap-2.5">
        <span className="relative flex h-7 w-7 items-center justify-center rounded-lg bg-brand text-brand-foreground">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <path
              d="M4 14c3-6 5-9 8-9s5 3 8 9c-3 6-5 9-8 9s-5-3-8-9Z"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M12 5v18"
              stroke="currentColor"
              strokeWidth="1.8"
              opacity="0.5"
            />
          </svg>
        </span>
        <span className="text-[15px] font-semibold tracking-tight text-ink">
          Local Flow
          <span className="text-brand"> Digital</span>
        </span>
      </span>
    </span>
  )
}
