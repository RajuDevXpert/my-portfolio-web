"use client"

import * as React from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"

export function ModeToggle() {
  const { setTheme } = useTheme()
  const [open, setOpen] = React.useState(false)

  const handleThemeChange = (theme) => {
    setTheme(theme)
    setOpen(false) 
  }

  return (
    <HoverCard open={open} onOpenChange={setOpen} openDelay={0} closeDelay={100}>
      <HoverCardTrigger asChild>
        <Button variant="outline" size="icon">
          <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </HoverCardTrigger>
      <HoverCardContent align="end" className="w-40 p-2">
        <div className="flex flex-col gap-1">
          <Button 
            variant="ghost" 
            className="w-full justify-start h-8 px-2 text-sm" 
            onClick={() => handleThemeChange("light")}
          >
            Light
          </Button>
          <Button 
            variant="ghost" 
            className="w-full justify-start h-8 px-2 text-sm" 
            onClick={() => handleThemeChange("dark")}
          >
            Dark
          </Button>
          <Button 
            variant="ghost" 
            className="w-full justify-start h-8 px-2 text-sm" 
            onClick={() => handleThemeChange("system")}
          >
            System
          </Button>
        </div>
      </HoverCardContent>
    </HoverCard>
  )
}
