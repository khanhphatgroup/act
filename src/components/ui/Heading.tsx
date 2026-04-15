import { type ReactNode } from "react";

type HeadingLevel = "h1" | "h2" | "h3" | "h4";

type HeadingProps = {
  as?: HeadingLevel;
  children: ReactNode;
  className?: string;
};

const levelStyles: Record<HeadingLevel, string> = {
  h1: "text-h1 font-bold",
  h2: "text-h2 font-semibold",
  h3: "text-h3 font-semibold",
  h4: "text-h4 font-medium",
};

export function Heading({
  as: Tag = "h2",
  children,
  className = "",
}: HeadingProps) {
  return (
    <Tag
      className={`font-heading text-brand-primary ${levelStyles[Tag]} ${className}`}
    >
      {children}
    </Tag>
  );
}
