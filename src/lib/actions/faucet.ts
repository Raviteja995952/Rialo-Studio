"use server"

import { db } from "@/lib/db"
import { auth } from "@clerk/nextjs/server"
import { revalidatePath } from "next/cache"

export async function claimFaucet() {
  const { userId } = await auth()
  if (!userId) throw new Error("Unauthorized")

  // Find or create user
  let user = await db.user.findUnique({ where: { id: userId } })
  
  if (!user) {
    // For a real app, you'd use Clerk webhooks to create the user row
    user = await db.user.create({
      data: {
        id: userId,
        email: "user@example.com", // Mock email for now
        walletBalance: 1000,
      }
    })
  }

  const now = new Date()
  if (user.lastFaucetClaim) {
    const hoursSinceLastClaim = (now.getTime() - user.lastFaucetClaim.getTime()) / (1000 * 60 * 60)
    if (hoursSinceLastClaim < 24) {
      throw new Error("You must wait 24 hours between claims")
    }
  }

  await db.$transaction([
    db.user.update({
      where: { id: userId },
      data: {
        walletBalance: { increment: 500 },
        lastFaucetClaim: now
      }
    }),
    db.transaction.create({
      data: {
        userId,
        type: "Faucet Claim",
        amount: 500,
      }
    })
  ])

  revalidatePath("/", "layout")
  return { success: true }
}

export async function getTransactions() {
  const { userId } = await auth()
  if (!userId) return []

  const { safeGetTransactions } = await import("@/lib/repository")
  return safeGetTransactions(userId)
}

export async function getWalletDetails() {
  const { userId } = await auth()
  if (!userId) return { balance: 0, lastClaim: null }

  try {
    const user = await db.user.findUnique({
      where: { id: userId },
      select: { walletBalance: true, lastFaucetClaim: true }
    })

    return {
      balance: user?.walletBalance || 1000, // Show default 1000 if not created yet
      lastClaim: user?.lastFaucetClaim || null
    }
  } catch (error: any) {
    console.error("Safe DB Error (Wallet):", error.message)
    return { balance: 1000, lastClaim: null }
  }
}
