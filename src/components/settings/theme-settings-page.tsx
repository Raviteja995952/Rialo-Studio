"use client"

import { useTheme } from "next-themes"
import { updateUserTheme } from "@/lib/actions/user"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"

export function ThemeSettingsPage() {
  const { theme, setTheme } = useTheme()

  const handleThemeChange = async (newTheme: string) => {
    setTheme(newTheme)
    try {
      await updateUserTheme(newTheme)
    } catch (e) {
      console.error("Failed to persist theme")
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium">Appearance</h3>
        <p className="text-sm text-muted-foreground">
          Customize the appearance of the application. Automatically switches between day
          and night themes if "System" is selected.
        </p>
      </div>
      <div className="space-y-4">
        <RadioGroup
          defaultValue={theme}
          onValueChange={handleThemeChange}
          className="grid max-w-md grid-cols-3 gap-8"
        >
          <div>
            <RadioGroupItem value="light" id="light" className="sr-only" />
            <Label
              htmlFor="light"
              className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
            >
              <div className="mb-3 rounded-full bg-[#ecedef] p-2">
                <div className="h-4 w-4 rounded-full bg-white border border-[#d3d4d5]" />
              </div>
              Light
            </Label>
          </div>
          <div>
            <RadioGroupItem value="dark" id="dark" className="sr-only" />
            <Label
              htmlFor="dark"
              className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
            >
              <div className="mb-3 rounded-full bg-[#1c1c1e] p-2">
                <div className="h-4 w-4 rounded-full bg-black border border-[#2c2c2e]" />
              </div>
              Dark
            </Label>
          </div>
          <div>
            <RadioGroupItem value="system" id="system" className="sr-only" />
            <Label
              htmlFor="system"
              className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
            >
              <div className="mb-3 rounded-full bg-gradient-to-tr from-[#1c1c1e] to-[#ecedef] p-2">
                <div className="h-4 w-4 rounded-full bg-transparent border border-muted" />
              </div>
              System
            </Label>
          </div>
        </RadioGroup>
      </div>
    </div>
  )
}
