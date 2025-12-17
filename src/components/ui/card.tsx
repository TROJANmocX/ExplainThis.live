import * as React from "react"
import { cn } from "@/lib/utils"

// A simple card component for output
export function Card({ className, children }: { className?: string, children: React.ReactNode }) {
    return (
        <div className={cn("rounded-lg border bg-card text-card-foreground shadow-sm", className)}>
            {children}
        </div>
    )
}
