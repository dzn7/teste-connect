import * as React from "react"
import { HoverButton } from "@/components/ui/hover-button"
import { cn } from "@/lib/utils"

interface ConnectCtaButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "type"> {
  href: string
}

type CtaStyleVars = React.CSSProperties & {
  "--circle-start"?: string
  "--circle-end"?: string
}

const ConnectCtaButton = React.forwardRef<HTMLButtonElement, ConnectCtaButtonProps>(
  ({ href, className, children, onClick, style, ...props }, ref) => {
    const handleClick = React.useCallback(
      (event: React.MouseEvent<HTMLButtonElement>) => {
        onClick?.(event)
        if (event.defaultPrevented) return

        if (href.startsWith("#")) {
          const target = document.querySelector<HTMLElement>(href)
          if (target) {
            target.scrollIntoView({ behavior: "smooth", block: "start" })
            if (window.location.hash !== href) {
              window.history.pushState(null, "", href)
            }
            return
          }

          window.location.hash = href.slice(1)
          return
        }

        window.location.assign(href)
      },
      [href, onClick]
    )

    const mergedStyle = React.useMemo<CtaStyleVars>(
      () => ({
        "--circle-start": "#9fe7ff",
        "--circle-end": "#0d58e7",
        ...(style as CtaStyleVars),
      }),
      [style]
    )

    return (
      <HoverButton
        ref={ref}
        type="button"
        className={cn(
          "group relative inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5",
          "!text-white font-semibold tracking-[-0.01em]",
          "!bg-[linear-gradient(132deg,#66d7ff_0%,#2f96ff_28%,#0f6aef_58%,#003ea9_100%)]",
          "shadow-[0_16px_36px_rgba(0,71,181,0.45),inset_0_1px_0_rgba(255,255,255,0.52)]",
          "hover:!bg-[linear-gradient(132deg,#7ce2ff_0%,#4fafff_30%,#1e7dff_60%,#0054d6_100%)]",
          "transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9fe7ff]",
          "focus-visible:ring-offset-2 focus-visible:ring-offset-[#042766]",
          className
        )}
        onClick={handleClick}
        style={mergedStyle}
        {...props}
      >
        <span className="relative z-[2] flex items-center gap-2">{children}</span>
      </HoverButton>
    )
  }
)

ConnectCtaButton.displayName = "ConnectCtaButton"

export { ConnectCtaButton }
