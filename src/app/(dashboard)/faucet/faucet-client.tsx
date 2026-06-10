"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { claimFaucet } from "@/lib/actions/faucet"
import { toast } from "sonner"
import { DownloadCloud } from "lucide-react"

export function FaucetClient({ lastClaim }: { lastClaim: Date | null }) {
  const [isClaiming, setIsClaiming] = useState(false)

  const handleClaim = async () => {
    try {
      setIsClaiming(true)
      await claimFaucet()
      toast.success("Successfully claimed 500 tUSDC")
    } catch (error: any) {
      toast.error(error.message || "Failed to claim faucet")
    } finally {
      setIsClaiming(false)
    }
  }

  // Calculate if button should be disabled
  const now = new Date()
  let disabled = false
  let buttonText = "Claim 500 tUSDC"

  if (lastClaim) {
    const hoursSince = (now.getTime() - new Date(lastClaim).getTime()) / (1000 * 60 * 60)
    if (hoursSince < 24) {
      disabled = true
      buttonText = `Available in ${Math.ceil(24 - hoursSince)} hours`
    }
  }

  return (
    <Button 
      size="lg" 
      className="w-full sm:w-auto"
      onClick={handleClaim} 
      disabled={disabled || isClaiming}
    >
      <DownloadCloud className="mr-2 h-4 w-4" />
      {isClaiming ? "Claiming..." : buttonText}
    </Button>
  )
}
