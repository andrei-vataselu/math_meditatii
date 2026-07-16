"use client";

import { useCallback, type ReactNode } from "react";

/** Split so the full address never appears as one continuous string in HTML. */
const LOCAL_PARTS = ["denisa", "nita", "08"] as const;
const DOMAIN_PARTS = ["gmail", "com"] as const;

function buildAddress() {
  return `${LOCAL_PARTS.join("")}@${DOMAIN_PARTS.join(".")}`;
}

type ObfuscatedEmailProps = {
  className?: string;
  /** Content before the address (e.g. icon). */
  leading?: ReactNode;
  /** Classes for the address text wrapper. */
  textClassName?: string;
};

/**
 * Renders a human-readable email without a continuous mailto:/address string
 * in the initial HTML. Assembles mailto on click.
 */
export default function ObfuscatedEmail({
  className,
  leading,
  textClassName,
}: ObfuscatedEmailProps) {
  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      window.location.href = `mailto:${buildAddress()}`;
    },
    [],
  );

  return (
    <a
      href="/contact"
      onClick={handleClick}
      className={className}
      aria-label="Trimite email"
    >
      {leading}
      <span className={textClassName}>
        <span>{LOCAL_PARTS.join("")}</span>
        <span aria-hidden="true">&#64;</span>
        <span>{DOMAIN_PARTS.join(".")}</span>
      </span>
    </a>
  );
}
