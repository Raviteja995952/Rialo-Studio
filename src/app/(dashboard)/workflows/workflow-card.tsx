"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MoreVertical, Play } from "lucide-react"
import { triggerWorkflow } from "@/lib/actions/workflow"
import { toast } from "sonner"

export function WorkflowCard({ wf }: { wf: any }) {
  const [isTriggering, setIsTriggering] = useState(false)

  const handleTrigger = async () => {
    try {
      setIsTriggering(true)
      toast.info("Triggering workflow execution...")
      await triggerWorkflow(wf.id)
      toast.success("Execution completed and registered onchain!")
    } catch (error) {
      toast.error("Execution failed")
    } finally {
      setIsTriggering(false)
    }
  }

  return (
    <Card className="group transition-all hover:shadow-md">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-lg">{wf.name}</CardTitle>
            <CardDescription className="mt-1 flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <Badge variant={wf.status === "Waiting" ? "secondary" : "default"}>
                  {wf.status}
                </Badge>
                {wf.onchainStatus && (
                  <Badge variant="outline" className={wf.onchainStatus === "Confirmed" ? "bg-green-500/10 text-green-500 border-green-500/20" : ""}>
                    {wf.onchainStatus}
                  </Badge>
                )}
              </div>
            </CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Button 
              variant="secondary" 
              size="icon" 
              className="h-8 w-8" 
              onClick={handleTrigger}
              disabled={isTriggering || wf.status === "Executing"}
            >
              <Play className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 -mr-2">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2 text-sm text-muted-foreground">
          <div className="flex justify-between">
            <span>Trigger:</span>
            <span className="font-medium text-foreground">{wf.triggerType}</span>
          </div>
          <div className="flex justify-between">
            <span>Condition:</span>
            <span className="font-medium text-foreground">{wf.conditionType} {wf.conditionValue}</span>
          </div>
          <div className="flex justify-between">
            <span>Action:</span>
            <span className="font-medium text-foreground">{wf.actionType}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
