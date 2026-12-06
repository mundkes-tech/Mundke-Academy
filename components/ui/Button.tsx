import Link from "next/link";
import { cn } from "@/lib/utils";

const variants = {
  primary: "bg-accent text-white hover:bg-accent-hover",
  secondary: "border border-ink/25 text-ink hover:border-ink",
  light: "bg-paper text-ink hover:bg-white",
  outlineLight: "border border-paper/40 text-paper hover:border-paper",
} as const;

const sizes = {
  sm: "min-h-11 px-4 text-sm",
  md: "min-h-12 px-5 text-[0.95rem]",
  lg: "min-h-14 px-7 text-base",
} as const;

export type ButtonStyleProps = {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  className?: string;
};

export function buttonClasses({ variant = "primary", size = "md", className }: ButtonStyleProps = {}) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-md font-medium whitespace-nowrap transition-colors duration-200 disabled:pointer-events-none disabled:opacity-60",
    variants[variant],
    sizes[size],
    className,
  );
}

type LinkProps = ButtonStyleProps & Omit<React.ComponentProps<typeof Link>, "className"> & { children: React.ReactNode };

export function ButtonLink({ variant, size, className, ...props }: LinkProps) {
  return <Link {...props} className={buttonClasses({ variant, size, className })} />;
}
