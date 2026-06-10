"use server"

import { db } from "@/lib/db"
import { auth } from "@clerk/nextjs/server"

export async function getExecutions() {
  const { userId } = await auth()
  if (!userId) return []

  const { safeGetExecutions } = await import("@/lib/repository")
  return safeGetExecutions(userId)
}
