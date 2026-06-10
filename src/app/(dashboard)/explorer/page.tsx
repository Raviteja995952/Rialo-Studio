import { db } from "@/lib/db"
import { auth } from "@clerk/nextjs/server"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Globe, ArrowUpRight, Copy } from "lucide-react"

export default async function ExplorerPage() {
  const { userId } = await auth()
  if (!userId) return null

  // Fetch workflows and executions that have a txHash
  const workflows = await db.workflow.findMany({
    where: { userId, txHash: { not: null } },
    orderBy: { createdAt: 'desc' },
    take: 20
  })

  const executions = await db.execution.findMany({
    where: { workflow: { userId }, txHash: { not: null } },
    include: { workflow: true },
    orderBy: { startedAt: 'desc' },
    take: 20
  })

  // Normalize into a single ledger array
  const ledger = [
    ...workflows.map(w => ({
      id: w.id,
      hash: w.txHash,
      type: "Workflow Registration",
      status: w.onchainStatus,
      network: w.network,
      timestamp: w.createdAt,
      workflowName: w.name
    })),
    ...executions.map(e => ({
      id: e.id,
      hash: e.txHash,
      type: "Execution Proof",
      status: "Confirmed", // Executions with a hash are assumed confirmed for demo
      network: e.workflow.network,
      timestamp: e.startedAt,
      workflowName: e.workflow.name
    }))
  ].sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Onchain Explorer</h1>
        <p className="text-muted-foreground">
          Immutable ledger of your workflows and automated executions on the Rialo network.
        </p>
      </div>

      <div className="rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Transaction Hash</TableHead>
              <TableHead>Event Type</TableHead>
              <TableHead>Workflow</TableHead>
              <TableHead>Network</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Age</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {ledger.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                  No onchain activity found.
                </TableCell>
              </TableRow>
            ) : (
              ledger.map((item) => (
                <TableRow key={`${item.type}-${item.id}`}>
                  <TableCell className="font-mono text-xs flex items-center gap-2 text-primary">
                    <span className="truncate w-32">{item.hash}</span>
                    <Copy className="h-3 w-3 cursor-pointer hover:text-muted-foreground" />
                  </TableCell>
                  <TableCell>
                    <Badge variant={item.type === "Workflow Registration" ? "outline" : "secondary"}>
                      {item.type}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-medium">{item.workflowName}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Globe className="h-3 w-3" />
                      {item.network}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={item.status === "Pending" ? "default" : "success"} className={item.status === "Confirmed" ? "bg-green-500/10 text-green-500 hover:bg-green-500/20" : ""}>
                      {item.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right text-muted-foreground text-sm">
                    {new Date(item.timestamp).toLocaleString()}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
