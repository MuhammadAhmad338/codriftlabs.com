type BrandMarkProps = {
  className?: string;
};

export function BrandMark({ className = "block size-6 shrink-0 overflow-visible text-[#111111]" }: BrandMarkProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M3 6.5L13.5 2.5V25.5L3 29.5V6.5Z" fill="currentColor" fillOpacity="0.9" />
      <path d="M18.5 2.5L29 6.5V29.5L18.5 25.5V2.5Z" fill="currentColor" fillOpacity="0.7" />
      <path d="M13.5 8L18.5 6.5V24.5L13.5 26V8Z" fill="currentColor" />
    </svg>
  );
}
