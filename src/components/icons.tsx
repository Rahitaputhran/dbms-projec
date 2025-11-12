import type { SVGProps } from "react";

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M17 3.34a10 10 0 1 1-14.998 9.27" />
      <path d="M17 3.34C13.5 6.5 13 11.5 14.5 15s5.5 5 9.5 4.5" />
    </svg>
  );
}
