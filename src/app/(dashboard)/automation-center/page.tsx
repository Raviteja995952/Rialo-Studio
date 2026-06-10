import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { getWorkflows } from "@/lib/actions/workflow"
import { CheckCircle2, Circle, Clock, PlayCircle, XCircle } from "lucide-react"

const statusConfig: Record<string, { icon: React.ElementType, color: string, label: string }> = {
  "Waiting": { icon: Clock, color: "text-yellow-500", label: "Waiting" },
  "Triggered": { icon: Circle, color: "text-blue-500", label: "Triggered" },
  "Executing": { icon: PlayCircle, color: "text-purple-500", label: "Executing" },
  "Confirmed Onchain": { icon: CheckCircle2, color: "text-emerald-500", label: "Confirmed Onchain" },
  "Completed": { icon: CheckCircle2, color: "text-green-500", label: "Completed" },
  "Failed": { icon: XCircle, color: "text-red-500", label: "Failed" },
}

export default async function AutomationCenterPage() {
  const workflows = await getWorkflows()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Automation Center</h1>
        <p className="text-muted-foreground">
          Live monitoring of Rialo Reactive Execution Engine.
        </p>
      </div>

      <div className="grid gap-6">
        {workflows.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground">
              No active workflows to monitor.
            </CardContent>
          </Card>
        ) : (
          workflows.map((wf: any) => {
            const config = statusConfig[wf.status] || statusConfig["Waiting"]
            const Icon = config.icon

            return (
              <Card key={wf.id} className="relative overflow-hidden border-l-4" style={{ borderLeftColor: `var(--${config.color.split('-')[1]}-500)` }}>
                <div className="absolute top-0 right-0 p-6 opacity-10 pointer-events-none">
                  <Icon className="w-24 h-24" />
                </div>
                <CardHeader>
                  <CardTitle className="text-xl flex items-center gap-2">
                    <Icon className={`h-6 w-6 ${config.color}`} />
                    {wf.name}
                  </CardTitle>
                  <CardDescription>Created at {new Date(wf.createdAt).toLocaleString()}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-4">
                    <div className="flex-1 space-y-4">
                      {/* Timeline UI */}
                      <div className="relative flex justify-between items-center w-full max-w-3xl">
                        {/* Connecting Line */}
                        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-muted -translate-y-1/2" />
                        
                        {Object.keys(statusConfig).map((status, index) => {
                          if (status === "Failed" && wf.status !== "Failed") return null;
                          if (wf.status === "Failed" && status === "Completed") return null;
                          
                          const StatusIcon = statusConfig[status].icon
                          const isActive = wf.status === status
                          const isPast = Object.keys(statusConfig).indexOf(wf.status) > index && wf.status !== "Failed"
                          const isExecuting = wf.status === "Executing" && status === "Executing"
                          
                          return (
                            <div key={status} className="relative z-10 flex flex-col items-center gap-2">
                              <div className={`rounded-full bg-background p-1.5 shadow-sm border-2 transition-all duration-300 ${isActive || isPast ? 'border-' + config.color.split('-')[1] + '-500 text-' + config.color.split('-')[1] + '-500' : 'border-muted text-muted'} ${isExecuting ? 'animate-pulse ring-4 ring-purple-500/20' : ''}`}>
                                <StatusIcon className={`h-5 w-5 ${isActive || isPast ? config.color : 'text-muted-foreground'}`} />
                              </div>
                              <span className={`text-xs font-semibold uppercase tracking-wider ${isActive ? 'text-foreground' : 'text-muted-foreground'}`}>
                                {status}
                              </span>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })
        )}
      </div>
    </div>
  )
}
