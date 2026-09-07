type BrandMarkProps = {
  className?: string;
};

export function BrandMark({ className = "block size-7 shrink-0 overflow-visible text-coral" }: BrandMarkProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 28 28"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g fill="currentColor" transform="rotate(-12 14 14)">
        <path d="M3 4.66 13-.66v24L3 28.66z" />
        <path d="M15-.66 25 4.66v24l-10-5.32z" />
      </g>
    </svg>
  );
}
