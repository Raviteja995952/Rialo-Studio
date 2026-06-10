"use client"

import { useEffect, useRef } from "react"
import { useTheme } from "next-themes"
import { getUserTheme } from "@/lib/actions/user"
import { useAuth } from "@clerk/nextjs"

export function ThemeSync() {
  const { setTheme } = useTheme()
  const { isSignedIn } = useAuth()
  const syncedRef = useRef(false)

  useEffect(() => {
    if (isSignedIn && !syncedRef.current) {
      getUserTheme().then((theme) => {
        if (theme) {
          setTheme(theme)
          syncedRef.current = true
        }
      })
    }
  }, [isSignedIn, setTheme])

  return null
}
