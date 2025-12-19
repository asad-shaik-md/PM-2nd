import * as React from "react"
import { cn } from "@/lib/utils"

const Card = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "rounded-xl border border-[#2d3633] bg-[#1c2421] text-card-foreground shadow shadow-black/40",
        className
      )}
      {...props}
    />
  )
)
Card.displayName = "Card"

export { Card }
