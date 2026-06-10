"use server"

import { db } from "@/lib/db"
import { auth } from "@clerk/nextjs/server"

export async function getUserTheme() {
  const { userId } = await auth()
  if (!userId) return "dark" // default

  try {
    const user = await db.user.findUnique({
      where: { id: userId },
      select: { theme: true }
    })
    return user?.theme || "dark"
  } catch (error) {
    console.error("Failed to get user theme:", error)
    return "dark"
  }
}

export async function updateUserTheme(theme: string) {
  const { userId } = await auth()
  if (!userId) throw new Error("Unauthorized")

  try {
    await db.user.upsert({
      where: { id: userId },
      update: { theme },
      create: {
        id: userId,
        email: "user@example.com", // Will be updated by Clerk webhooks in a real app
        theme,
      }
    })
    return { success: true }
  } catch (error) {
    console.error("Failed to update user theme:", error)
    throw new Error("Failed to update theme")
  }
}
