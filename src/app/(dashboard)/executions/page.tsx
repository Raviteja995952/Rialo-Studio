import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { getExecutions } from "@/lib/actions/execution"

export default async function ExecutionsPage() {
  const executions = await getExecutions()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Executions</h1>
        <p className="text-muted-foreground">
          Audit trail of all workflow executions.
        </p>
      </div>

      <div className="rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Workflow</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Message</TableHead>
              <TableHead>Started At</TableHead>
              <TableHead className="text-right">Duration</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {executions.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                  No executions found.
                </TableCell>
              </TableRow>
            ) : (
              executions.map((exec: any) => (
                <TableRow key={exec.id}>
                  <TableCell className="font-medium">{exec.workflow.name}</TableCell>
                  <TableCell>
                    <Badge variant={exec.status === "Completed" ? "default" : exec.status === "Failed" ? "destructive" : "secondary"}>
                      {exec.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{exec.message || "-"}</TableCell>
                  <TableCell>{new Date(exec.startedAt).toLocaleString()}</TableCell>
                  <TableCell className="text-right">
                    {exec.completedAt 
                      ? `${Math.max(1, new Date(exec.completedAt).getTime() - new Date(exec.startedAt).getTime())}ms`
                      : "-"
                    }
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
