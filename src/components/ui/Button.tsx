import * as React from "react"
import { cn } from "@/lib/utils"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "glass" | "link";
  size?: "sm" | "md" | "lg" | "icon";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/20 disabled:pointer-events-none disabled:opacity-50",
          {
            "bg-amber text-ink hover:bg-sand shadow-[0_10px_24px_-12px_rgba(0,0,0,0.8)]": variant === "primary",
            "bg-moss text-foreground hover:bg-moss/85": variant === "secondary",
            "border border-moss/50 bg-moss/5 hover:bg-moss/20 hover:border-moss text-foreground": variant === "outline",
            "hover:bg-white/10 text-stone-300 hover:text-foreground": variant === "ghost",
            "glass hover:bg-white/10 text-foreground": variant === "glass",
            "text-stone-400 hover:text-foreground underline-offset-4 hover:underline p-0! h-auto!": variant === "link",
            "h-9 px-4 text-xs": size === "sm",
            "h-11 px-6 text-sm": size === "md",
            "h-13 px-8 text-base": size === "lg",
            "h-10 w-10": size === "icon",
          },
          className
        )}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
