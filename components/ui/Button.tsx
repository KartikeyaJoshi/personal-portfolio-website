"use client";

import * as React from "react";
import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";
import { LucideIcon } from "lucide-react";
import { scrollToSectionId } from "@/components/layout/ContinuousScroll";

export const buttonVariants = cva(
  "inline-flex min-h-11 items-center justify-center gap-2 font-body font-medium text-center select-none cursor-pointer active:translate-y-0 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-green/20 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-accent-green text-white hover:bg-accent-green-hover hover:-translate-y-[2px] hover:shadow-soft",
        secondary: "bg-bg-card border border-border-custom text-text-primary shadow-sm hover:bg-bg-hover hover:-translate-y-[2px] hover:shadow-soft",
        social: "w-12 h-12 rounded-full border border-border-custom/50 text-text-secondary hover:text-text-primary hover:bg-bg-hover",
      },
      size: {
        default: "h-14 px-8 rounded-btn text-base", // 56px height, 32px padding (px-8)
        sm: "h-11 px-6 rounded-btn text-sm",
        icon: "w-10 h-10 rounded-full",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  href?: string;
  external?: boolean;
  download?: boolean | string;
  leftIcon?: LucideIcon;
  rightIcon?: LucideIcon;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, href, external, download, leftIcon: LeftIcon, rightIcon: RightIcon, children, onClick, ...props }, ref) => {
    const iconSize = size === "sm" ? "w-4 h-4" : "w-5 h-5";
    
    const content = (
      <>
        {LeftIcon && <LeftIcon className={cn(iconSize, "flex-shrink-0")} strokeWidth={1.8} />}
        {children}
        {RightIcon && <RightIcon className={cn(iconSize, "flex-shrink-0")} strokeWidth={1.8} />}
      </>
    );

    if (href) {
      if (external || download) {
        return (
          <a
            href={href}
            target={download ? undefined : "_blank"}
            rel={download ? undefined : "noopener noreferrer"}
            download={download}
            className={cn(buttonVariants({ variant, size, className }))}
            onClick={
              onClick as unknown as React.MouseEventHandler<HTMLAnchorElement>
            }
          >
            {content}
          </a>
        );
      }

      const isHash = href.startsWith("#");
      const handleClick: React.MouseEventHandler<HTMLAnchorElement> = (e) => {
        if (isHash) {
          e.preventDefault();
          scrollToSectionId(href.slice(1), "smooth");
        }
        (
          onClick as unknown as
            | React.MouseEventHandler<HTMLAnchorElement>
            | undefined
        )?.(e);
      };

      return (
        <Link
          href={href}
          onClick={handleClick}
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
        onClick={onClick}
        {...props}
      >
        {content}
      </button>
    );
  }
);
Button.displayName = "Button";
