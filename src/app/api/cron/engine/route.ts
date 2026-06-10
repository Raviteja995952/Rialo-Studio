import { NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET(req: Request) {
  // In a real app, verify cron secret
  // const authHeader = req.headers.get('authorization');
  // if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
  //   return new Response('Unauthorized', { status: 401 });
  // }

  console.log("Running Reactive Execution Engine...")
  
  try {
    const { safeGetAllWorkflowsForCron } = await import("@/lib/repository")
    const workflows = await safeGetAllWorkflowsForCron()

    let executionsCount = 0

    for (const wf of workflows) {
      let conditionMet = false

      // Evaluate Condition
      if (wf.triggerType === "Treasury Balance") {
        const balance = wf.user.walletBalance
        const value = parseInt(wf.conditionValue)

        if (wf.conditionType === "Less Than" && balance < value) conditionMet = true
        if (wf.conditionType === "Greater Than" && balance > value) conditionMet = true
        if (wf.conditionType === "Equals" && balance === value) conditionMet = true
      } else {
        // Mock condition met for other types periodically
        conditionMet = Math.random() > 0.8
      }

      if (conditionMet) {
        // Trigger execution
        await db.workflow.update({
          where: { id: wf.id },
          data: { status: "Executing" }
        })

        const execution = await db.execution.create({
          data: {
            workflowId: wf.id,
            status: "Executing",
            message: "Evaluating condition and executing action..."
          }
        })

        // Simulate Action Execution Delay (in a real system this would be a background job)
        // For the API we'll just process it inline quickly
        
        let txMessage = ""
        if (wf.actionType === "Generate Alert") {
          txMessage = `Alert: Condition met for ${wf.name}`
          await db.transaction.create({
            data: {
              userId: wf.userId,
              type: "Alert Generated",
              amount: 0,
            }
          })
        }

        // Complete Execution
        await db.execution.update({
          where: { id: execution.id },
          data: {
            status: "Completed",
            completedAt: new Date(),
            message: txMessage || "Action executed successfully"
          }
        })

        await db.workflow.update({
          where: { id: wf.id },
          data: { status: "Completed" }
        })

        executionsCount++
      } else {
        // Ensure it's in Waiting state if condition not met
        if (wf.status !== "Waiting") {
          await db.workflow.update({
            where: { id: wf.id },
            data: { status: "Waiting" }
          })
        }
      }
    }

    return NextResponse.json({ success: true, evaluated: workflows.length, executed: executionsCount })
  } catch (error: any) {
    console.error("Execution engine error:", error)
    return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  }
}
