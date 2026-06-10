import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { PlusCircle } from "lucide-react"
import Link from "next/link"
import { getWorkflows } from "@/lib/actions/workflow"
import { WorkflowCard } from "./workflow-card"

export default async function WorkflowsPage() {
  const workflows = await getWorkflows()

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Workflows</h1>
          <p className="text-muted-foreground">
            Manage your reactive autonomous workflows.
          </p>
        </div>
        <Link href="/workflows/builder">
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            New Workflow
          </Button>
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {workflows.length === 0 ? (
          <div className="col-span-full py-12 text-center border rounded-lg border-dashed">
            <h3 className="mt-4 text-lg font-semibold">No workflows found</h3>
            <p className="mb-4 text-muted-foreground">Get started by creating a new reactive workflow.</p>
            <Link href="/workflows/builder">
              <Button variant="outline">Create your first workflow</Button>
            </Link>
          </div>
        ) : (
          workflows.map((wf: any) => (
            <WorkflowCard key={wf.id} wf={wf} />
          ))
        )}
      </div>
    </div>
  )
}
