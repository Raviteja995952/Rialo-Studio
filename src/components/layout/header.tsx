import { UserButton } from "@clerk/nextjs"
import { auth } from "@clerk/nextjs/server"
import { Badge } from "@/components/ui/badge"
import { Wallet } from "lucide-react"

import { getWalletDetails } from "@/lib/actions/faucet"
import { ThemeSwitcher } from "@/components/theme-switcher"

export async function Header() {
  const { balance } = await getWalletDetails()

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background/95 px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6 py-4 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex flex-1 items-center justify-between md:justify-end gap-4">
        <div className="ml-auto flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full border bg-card text-sm font-medium">
            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-muted-foreground">Rialo Devnet</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border bg-card text-sm font-medium">
            <Wallet className="h-4 w-4 text-muted-foreground" />
            <span>{balance} tUSDC</span>
          </div>
          <ThemeSwitcher />
          <UserButton />
        </div>
      </div>
    </header>
  )
}
