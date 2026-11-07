import * as React from "react";
import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center font-sans font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-700 disabled:pointer-events-none disabled:opacity-50 select-none",
  {
    variants: {
      variant: {
        primary:
          "bg-ink-900 text-ivory-50 border border-transparent rounded-btn hover:bg-gold-500 hover:text-ink-900 active:scale-[0.99] shadow-sm",
        gold:
          "bg-gold-500 text-ink-900 border border-transparent rounded-btn font-semibold hover:bg-gold-500/90 active:scale-[0.99] shadow-sm",
        outline:
          "bg-transparent text-ink-900 border border-line rounded-btn hover:border-gold-500 hover:bg-ivory-100/70 active:scale-[0.99]",
        link:
          "bg-transparent text-ink-900 hover:text-gold-700 p-0 font-medium group underline-offset-4 hover:underline",
      },
      size: {
        md: "h-11 px-5 py-2.5 text-[15px]",
        lg: "h-12 px-7 py-3 text-base",
      },
    },
    compoundVariants: [
      {
        variant: "link",
        className: "h-auto p-0 text-[15px]",
      },
    ],
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  href?: string;
  external?: boolean;
  showArrow?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      href,
      external,
      showArrow = false,
      children,
      ...props
    },
    ref
  ) => {
    const isLinkVariant = variant === "link";
    const shouldDisplayArrow = showArrow || isLinkVariant;

    const content = (
      <>
        <span>{children}</span>
        {shouldDisplayArrow && (
          <ArrowRight
            className={cn(
              "ml-1.5 h-4 w-4 shrink-0 transition-transform duration-200",
              isLinkVariant && "group-hover:translate-x-1"
            )}
            aria-hidden="true"
          />
        )}
      </>
    );

    if (href) {
      if (external) {
        return (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ variant, size, className }))}
          >
            {content}
          </a>
        );
      }

      return (
        <Link
          href={href}
          className={cn(buttonVariants({ variant, size, className }))}
        >
          {content}
        </Link>
      );
    }

    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      >
        {content}
      </button>
    );
  }
);

Button.displayName = "Button";
