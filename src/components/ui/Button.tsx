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
          "inline-flex items-center justify-center whitespace-nowrap transition-all duration-500 font-bold uppercase tracking-[0.15em] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary/20 disabled:pointer-events-none disabled:opacity-50 select-none",
          {
            "bg-white text-black hover:bg-white/95 shadow-[0_15px_30px_-5px_rgba(0,0,0,0.5)] active:scale-[0.98]": variant === "primary",
            "bg-white/5 backdrop-blur-md border border-white/10 text-white hover:bg-white/10 hover:border-white/20 active:scale-[0.98] shadow-2xl": variant === "secondary",
            "border border-white/15 bg-transparent hover:bg-white/5 text-white active:scale-[0.98]": variant === "outline",
            "hover:bg-white/5 text-neutral-400 hover:text-white": variant === "ghost",
            "bg-(--primary-glow) text-primary hover:bg-(--primary-muted) border border-primary/20 backdrop-blur-xl": variant === "glass",
            "text-neutral-400 hover:text-primary transition-colors h-auto p-0": variant === "link",
            "h-9 px-4 text-[10px] rounded-lg": size === "sm",
            "h-12 px-8 text-[11px] rounded-xl": size === "md",
            "h-14 px-10 text-[12px] rounded-2xl": size === "lg",
            "h-10 w-10 rounded-full": size === "icon",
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
