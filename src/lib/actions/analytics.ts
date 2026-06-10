"use server"

import { db } from "@/lib/db"
import { auth } from "@clerk/nextjs/server"

export async function getAnalyticsMetrics() {
  const { userId } = await auth()
  if (!userId) throw new Error("Unauthorized")

  const [totalWorkflows, activeWorkflows, totalExecutions, successfulExecutions] = await Promise.all([
    db.workflow.count({ where: { userId } }),
    db.workflow.count({ where: { userId, status: { not: "Failed" } } }), // Or whatever 'active' means, maybe wait/triggered? Let's assume wait/triggered/executing
    db.execution.count({ where: { workflow: { userId } } }),
    db.execution.count({ where: { workflow: { userId }, status: "Completed" } }),
  ])

  const activeWorkflowsCount = await db.workflow.count({
    where: { userId, status: { in: ["Waiting", "Triggered", "Executing"] } }
  })

  const successRate = totalExecutions > 0 
    ? Math.round((successfulExecutions / totalExecutions) * 100) 
    : 0

  return {
    totalWorkflows,
    activeWorkflows: activeWorkflowsCount,
    totalExecutions,
    successRate
  }
}

export async function getExecutionTrends() {
  const { userId } = await auth()
  if (!userId) throw new Error("Unauthorized")

  const sevenDaysAgo = new Date()
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)
  sevenDaysAgo.setHours(0, 0, 0, 0)

  const executions = await db.execution.findMany({
    where: {
      workflow: { userId },
      startedAt: { gte: sevenDaysAgo }
    },
    select: { startedAt: true }
  })

  // Group by day in JS for database compatibility (SQLite vs Postgres)
  const daysMap = new Map<string, number>()
  
  // Initialize last 7 days with 0
  for (let i = 6; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    const dateStr = d.toLocaleDateString("en-US", { weekday: "short" })
    daysMap.set(dateStr, 0)
  }

  executions.forEach(exec => {
    const dateStr = exec.startedAt.toLocaleDateString("en-US", { weekday: "short" })
    if (daysMap.has(dateStr)) {
      daysMap.set(dateStr, (daysMap.get(dateStr) || 0) + 1)
    }
  })

  return Array.from(daysMap.entries()).map(([name, executions]) => ({
    name,
    executions
  }))
}

export async function getRecentExecutions() {
  const { userId } = await auth()
  if (!userId) throw new Error("Unauthorized")

  return await db.execution.findMany({
    where: { workflow: { userId } },
    orderBy: { startedAt: "desc" },
    take: 10,
    include: {
      workflow: { select: { name: true } }
    }
  })
}

export async function getExecutionDistribution() {
  const { userId } = await auth()
  if (!userId) throw new Error("Unauthorized")

  const distribution = await db.execution.groupBy({
    by: ["status"],
    where: { workflow: { userId } },
    _count: true
  })

  return distribution.map(d => ({
    name: d.status,
    value: d._count
  }))
}

export async function getTriggerFrequency() {
  const { userId } = await auth()
  if (!userId) throw new Error("Unauthorized")

  const frequencies = await db.workflow.groupBy({
    by: ["triggerType"],
    where: { userId },
    _count: true
  })

  return frequencies.map(f => ({
    name: f.triggerType,
    value: f._count
  }))
}

export async function getDashboardAnalytics() {
  const [metrics, trends, recent, distribution, triggerFreq] = await Promise.all([
    getAnalyticsMetrics(),
    getExecutionTrends(),
    getRecentExecutions(),
    getExecutionDistribution(),
    getTriggerFrequency()
  ])

  return { metrics, trends, recent, distribution, triggerFreq }
}
