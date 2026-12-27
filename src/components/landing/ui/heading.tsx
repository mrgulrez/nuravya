import { cn } from "@/lib/utils"

type HeadingProps = React.HTMLAttributes<HTMLHeadingElement> & { as?: "h1" | "h2" }

export function Heading({ as: Tag = "h2", className, ...props }: HeadingProps) {
    return (
        <Tag
            className={cn(
                "landing-display",
                Tag === "h1" ? "text-[clamp(2.6rem,6.6vw,6rem)] leading-[1]" : "text-[clamp(2rem,4.4vw,3.75rem)] leading-[1.06]",
                className,
            )}
            {...props}
        />
    )
}
