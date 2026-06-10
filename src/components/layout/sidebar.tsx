"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { 
  LayoutDashboard, 
  Workflow, 
  ActivitySquare, 
  History, 
  Coins, 
  BarChart3, 
  Settings,
  Copy,
  Globe
} from "lucide-react"
import { cn } from "@/lib/utils"

const navigation = [
  { name: 'Overview', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Templates', href: '/templates', icon: Copy },
  { name: 'Workflows', href: '/workflows', icon: Workflow },
  { name: 'Automation Center', href: '/automation-center', icon: ActivitySquare },
  { name: 'Executions', href: '/executions', icon: History },
  { name: 'Onchain Explorer', href: '/explorer', icon: Globe },
  { name: 'Faucet', href: '/faucet', icon: Coins },
  { name: 'Analytics', href: '/analytics', icon: BarChart3 },
  { name: 'Settings', href: '/settings', icon: Settings },
]

export function Sidebar({ className }: { className?: string }) {
  const pathname = usePathname()

  return (
    <div className={cn("pb-12 h-screen sticky top-0", className)}>
      <div className="space-y-4 py-4">
        <div className="px-3 py-2">
          <div className="mb-6 px-4 flex items-center gap-3">
            <div className="bg-primary/10 p-1.5 rounded-lg border border-primary/20">
              <img src="/logo.png" alt="Rialo Logo" className="w-6 h-6 object-contain dark:invert" />
            </div>
            <h2 className="text-xl font-bold tracking-tight bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
              Rialo Studio
            </h2>
          </div>
          <div className="space-y-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all hover:text-primary",
                  pathname === item.href ? "bg-muted text-primary" : "text-muted-foreground"
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
