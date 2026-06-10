"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Zap, Shield, Calendar, DollarSign } from "lucide-react"
import { createWorkflow } from "@/lib/actions/workflow"
import { toast } from "sonner"
import { useRouter } from "next/navigation"
import { useState } from "react"

const templates = [
  {
    id: "t1",
    name: "Low Treasury Alert",
    description: "Automatically sends an alert when the treasury balance falls below 1000 tUSDC.",
    icon: Shield,
    color: "text-red-500",
    data: {
      triggerType: "Treasury Balance",
      conditionType: "Less Than",
      conditionValue: "1000",
      actionType: "Generate Alert",
    }
  },
  {
    id: "t2",
    name: "Payroll Automation",
    description: "Executes automated payroll distributions on a specified date or cadence.",
    icon: Calendar,
    color: "text-blue-500",
    data: {
      triggerType: "Date Event",
      conditionType: "Equals",
      conditionValue: "End of Month",
      actionType: "Execute Payroll",
    }
  },
  {
    id: "t3",
    name: "Budget Protection",
    description: "Freezes outgoing spending when high-velocity transactions are detected.",
    icon: DollarSign,
    color: "text-yellow-500",
    data: {
      triggerType: "Wallet Activity",
      conditionType: "Greater Than",
      conditionValue: "High Velocity",
      actionType: "Freeze Spending",
    }
  },
  {
    id: "t4",
    name: "Weekly Report",
    description: "Generates a weekly summary of all reactive executions and balances.",
    icon: Zap,
    color: "text-green-500",
    data: {
      triggerType: "Date Event",
      conditionType: "Equals",
      conditionValue: "Friday",
      actionType: "Generate Alert", // Using Alert for report generation in demo
    }
  }
]

export default function TemplatesPage() {
  const router = useRouter()
  const [isDeploying, setIsDeploying] = useState<string | null>(null)

  const handleUseTemplate = async (template: typeof templates[0]) => {
    try {
      setIsDeploying(template.id)
      
      // Generate some dummy React Flow JSON for the template
      const nodes = [
        { id: '1', position: { x: 250, y: 100 }, data: { label: template.data.triggerType }, type: 'input' },
        { id: '2', position: { x: 250, y: 200 }, data: { label: `${template.data.conditionType} ${template.data.conditionValue}` }, type: 'default' },
        { id: '3', position: { x: 250, y: 300 }, data: { label: template.data.actionType }, type: 'output' },
      ]
      
      const edges = [
        { id: 'e1-2', source: '1', target: '2' },
        { id: 'e2-3', source: '2', target: '3' },
      ]

      await createWorkflow({
        name: template.name,
        triggerType: template.data.triggerType,
        conditionType: template.data.conditionType,
        conditionValue: template.data.conditionValue,
        actionType: template.data.actionType,
        nodes: JSON.stringify(nodes),
        edges: JSON.stringify(edges)
      })

      toast.success(`${template.name} workflow deployed successfully!`)
      router.push("/workflows")
    } catch (error) {
      toast.error("Failed to deploy template")
      setIsDeploying(null)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Templates</h1>
        <p className="text-muted-foreground">
          Deploy pre-configured institutional workflows with one click.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {templates.map((template) => {
          const Icon = template.icon
          return (
            <Card key={template.id} className="flex flex-col">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className={`p-2 w-fit rounded-lg bg-muted`}>
                    <Icon className={`h-6 w-6 ${template.color}`} />
                  </div>
                </div>
                <CardTitle className="text-xl mt-4">{template.name}</CardTitle>
                <CardDescription className="text-sm mt-2">{template.description}</CardDescription>
              </CardHeader>
              <CardContent className="mt-auto pt-4">
                <Button 
                  className="w-full" 
                  variant="outline"
                  onClick={() => handleUseTemplate(template)}
                  disabled={isDeploying !== null}
                >
                  {isDeploying === template.id ? "Deploying..." : "Use Template"}
                </Button>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
