import { NextResponse } from "next/server"
import { db } from "@/lib/db"
import { auth } from "@clerk/nextjs/server"
import { subDays, startOfDay, format } from "date-fns"

export async function GET() {
  try {
    const { userId } = await auth()
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // 1. Active Workflows (Total workflows created by user)
    const activeWorkflows = await db.workflow.count({
      where: { userId }
    })

    // 2. Executions Data
    const executions = await db.execution.findMany({
      where: { workflow: { userId } },
      orderBy: { startedAt: "desc" },
      include: { workflow: true }
    })

    const totalExecutions = executions.length
    
    // 3. Failed Executions
    const failedExecutions = executions.filter(e => e.status === "Failed").length

    // 4. Success Rate
    const completedExecutions = executions.filter(e => e.status === "Completed").length
    const successRate = totalExecutions === 0 ? 0 : Math.round((completedExecutions / totalExecutions) * 1000) / 10 // e.g. 99.9

    // 5. Recent Executions Feed
    const recentExecutions = executions.slice(0, 5).map(e => ({
      id: e.id,
      workflowName: e.workflow.name,
      status: e.status,
      startedAt: e.startedAt,
    }))

    // 6. Execution Trends Chart Data (Last 7 Days)
    const trends = []
    for (let i = 6; i >= 0; i--) {
      const targetDate = startOfDay(subDays(new Date(), i))
      const dateString = format(targetDate, "MMM dd")
      
      const count = executions.filter(e => {
        const execDate = startOfDay(new Date(e.startedAt))
        return execDate.getTime() === targetDate.getTime()
      }).length

      trends.push({
        date: dateString,
        executions: count
      })
    }

    return NextResponse.json({
      activeWorkflows,
      totalExecutions,
      successRate,
      failedExecutions,
      recentExecutions,
      trends
    })

  } catch (error: any) {
    console.error("Dashboard Metrics API Error:", error)
    return NextResponse.json({ error: "Failed to fetch metrics" }, { status: 500 })
  }
}
