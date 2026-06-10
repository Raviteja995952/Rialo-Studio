"use client"

import { UserProfile } from "@clerk/nextjs"
import { ThemeSettingsPage } from "@/components/settings/theme-settings-page"
import { Palette } from "lucide-react"

export default function SettingsPage() {
  return (
    <div className="flex w-full justify-center">
      <UserProfile routing="hash">
        <UserProfile.Page
          label="Appearance"
          labelIcon={<Palette className="h-4 w-4" />}
          url="appearance"
        >
          <ThemeSettingsPage />
        </UserProfile.Page>
      </UserProfile>
    </div>
  )
}
