"use client"

import { useState, useCallback, useRef } from "react"
import { useRouter } from "next/navigation"
import { 
  ReactFlow, 
  MiniMap, 
  Controls, 
  Background, 
  useNodesState, 
  useEdgesState,
  addEdge,
  Connection,
  Edge,
  ReactFlowProvider,
  useReactFlow,
  Panel
} from "@xyflow/react"
import "@xyflow/react/dist/style.css"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { createWorkflow } from "@/lib/actions/workflow"
import { toast } from "sonner"
import { ArrowLeft, Save, Zap, Settings2, PlaySquare } from "lucide-react"
import Link from "next/link"
import { Card } from "@/components/ui/card"

const initialNodes = [
  { id: '1', position: { x: 250, y: 100 }, data: { label: 'Treasury Balance' }, type: 'default' },
]
const initialEdges: Edge[] = []

let id = 0
const getId = () => `dndnode_${id++}`

function DnDFlow() {
  const router = useRouter()
  const reactFlowWrapper = useRef<HTMLDivElement>(null)
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges)
  const { screenToFlowPosition } = useReactFlow()
  
  const [name, setName] = useState("New Workflow")
  const [isSaving, setIsSaving] = useState(false)

  const onConnect = useCallback((params: Connection | Edge) => setEdges((eds) => addEdge(params, eds)), [setEdges])

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
  }, [])

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault()

      const type = event.dataTransfer.getData('application/reactflow')
      const label = event.dataTransfer.getData('application/label')

      if (typeof type === 'undefined' || !type) {
        return
      }

      const position = screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      })
      const newNode = {
        id: getId(),
        type,
        position,
        data: { label: `${label}` },
      }

      setNodes((nds) => nds.concat(newNode))
    },
    [screenToFlowPosition, setNodes],
  )

  const handleSave = async () => {
    try {
      setIsSaving(true)
      // Extract main flow for DB
      const trigger = nodes.find(n => n.data.label.includes('Balance') || n.data.label.includes('Activity'))?.data.label || 'Treasury Balance'
      const condition = nodes.find(n => n.data.label.includes('<') || n.data.label.includes('>'))?.data.label || 'Less Than'
      const action = nodes.find(n => n.data.label.includes('Alert') || n.data.label.includes('Payroll'))?.data.label || 'Generate Alert'

      await createWorkflow({
        name,
        triggerType: trigger as string,
        conditionType: condition as string,
        conditionValue: "100", // Defaulting for simple demo
        actionType: action as string,
        nodes: JSON.stringify(nodes),
        edges: JSON.stringify(edges)
      })
      toast.success("Workflow created successfully")
      router.push("/workflows")
    } catch (error) {
      toast.error("Failed to create workflow")
    } finally {
      setIsSaving(false)
    }
  }

  const onDragStart = (event: React.DragEvent, nodeType: string, label: string) => {
    event.dataTransfer.setData('application/reactflow', nodeType)
    event.dataTransfer.setData('application/label', label)
    event.dataTransfer.effectAllowed = 'move'
  }

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      <div className="flex items-center justify-between pb-4 border-b">
        <div className="flex items-center gap-4">
          <Link href="/workflows">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight">Builder</h1>
            <Input 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              className="w-64 ml-4 font-medium border-dashed"
            />
          </div>
        </div>
        <Button onClick={handleSave} disabled={isSaving}>
          <Save className="mr-2 h-4 w-4" />
          {isSaving ? "Saving..." : "Save Workflow"}
        </Button>
      </div>

      <div className="flex flex-1 gap-6 pt-6 min-h-0">
        <Card className="w-80 p-4 flex flex-col gap-4 overflow-y-auto bg-muted/30">
          <div className="mb-2">
            <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider mb-3">Triggers</h3>
            <div className="space-y-2">
              <div 
                className="p-3 border rounded-md bg-card cursor-grab hover:border-primary transition-colors flex items-center gap-3 text-sm font-medium"
                onDragStart={(e) => onDragStart(e, 'input', 'Treasury Balance')} 
                draggable
              >
                <Zap className="h-4 w-4 text-blue-500" />
                Treasury Balance
              </div>
              <div 
                className="p-3 border rounded-md bg-card cursor-grab hover:border-primary transition-colors flex items-center gap-3 text-sm font-medium"
                onDragStart={(e) => onDragStart(e, 'input', 'Wallet Activity')} 
                draggable
              >
                <Zap className="h-4 w-4 text-blue-500" />
                Wallet Activity
              </div>
            </div>
          </div>

          <div className="mb-2">
            <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider mb-3">Conditions</h3>
            <div className="space-y-2">
              <div 
                className="p-3 border rounded-md bg-card cursor-grab hover:border-primary transition-colors flex items-center gap-3 text-sm font-medium"
                onDragStart={(e) => onDragStart(e, 'default', 'Balance < 1000')} 
                draggable
              >
                <Settings2 className="h-4 w-4 text-yellow-500" />
                Balance &lt; 1000
              </div>
              <div 
                className="p-3 border rounded-md bg-card cursor-grab hover:border-primary transition-colors flex items-center gap-3 text-sm font-medium"
                onDragStart={(e) => onDragStart(e, 'default', 'Balance > 5000')} 
                draggable
              >
                <Settings2 className="h-4 w-4 text-yellow-500" />
                Balance &gt; 5000
              </div>
            </div>
          </div>

          <div className="mb-2">
            <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider mb-3">Actions</h3>
            <div className="space-y-2">
              <div 
                className="p-3 border rounded-md bg-card cursor-grab hover:border-primary transition-colors flex items-center gap-3 text-sm font-medium"
                onDragStart={(e) => onDragStart(e, 'output', 'Generate Alert')} 
                draggable
              >
                <PlaySquare className="h-4 w-4 text-green-500" />
                Generate Alert
              </div>
              <div 
                className="p-3 border rounded-md bg-card cursor-grab hover:border-primary transition-colors flex items-center gap-3 text-sm font-medium"
                onDragStart={(e) => onDragStart(e, 'output', 'Execute Payroll')} 
                draggable
              >
                <PlaySquare className="h-4 w-4 text-green-500" />
                Execute Payroll
              </div>
            </div>
          </div>
        </Card>

        <div className="flex-1 border rounded-lg overflow-hidden relative" ref={reactFlowWrapper}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onDrop={onDrop}
            onDragOver={onDragOver}
            fitView
            colorMode="system"
            className="bg-background"
          >
            <Panel position="top-right" className="bg-card p-2 rounded shadow-sm text-xs border">
              Drag nodes from the sidebar onto the canvas
            </Panel>
            <Controls />
            <MiniMap className="bg-card border" maskColor="var(--muted)" />
            <Background gap={16} size={1} color="var(--muted-foreground)" />
          </ReactFlow>
        </div>
      </div>
    </div>
  )
}

export default function WorkflowBuilder() {
  return (
    <ReactFlowProvider>
      <DnDFlow />
    </ReactFlowProvider>
  )
}
