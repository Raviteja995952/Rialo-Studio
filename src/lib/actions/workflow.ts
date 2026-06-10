"use server"

import { db } from "@/lib/db"
import { auth } from "@clerk/nextjs/server"
import { revalidatePath } from "next/cache"

import { registerWorkflowOnchain, submitExecutionProofOnchain } from "@/lib/network/rialo-network"

export async function createWorkflow(data: {
  name: string
  triggerType: string
  conditionType: string
  conditionValue: string
  actionType: string
  nodes?: string
  edges?: string
}) {
  const { userId } = await auth()
  if (!userId) throw new Error("Unauthorized")

  // 1. Create the workflow locally first to get the internal ID
  const workflow = await db.workflow.create({
    data: {
      userId,
      name: data.name,
      triggerType: data.triggerType,
      conditionType: data.conditionType,
      conditionValue: data.conditionValue,
      actionType: data.actionType,
      nodes: data.nodes,
      edges: data.edges,
    }
  })

  // 2. Register it on the Rialo Devnet
  try {
    const { workflowHash, txHash } = await registerWorkflowOnchain(workflow.id, data)
    
    // 3. Update the database with the onchain hashes
    await db.workflow.update({
      where: { id: workflow.id },
      data: {
        workflowHash,
        txHash,
        onchainStatus: "Confirmed",
        status: "Waiting" // Ready to be triggered
      }
    })
  } catch (error) {
    console.error("Failed to register workflow onchain:", error)
    await db.workflow.update({
      where: { id: workflow.id },
      data: { onchainStatus: "Failed" }
    })
  }

  revalidatePath("/workflows")
  revalidatePath("/automation-center")
  revalidatePath("/explorer")
  return workflow
}

export async function getWorkflows() {
  const { userId } = await auth()
  if (!userId) return []

  const { safeGetWorkflows } = await import("@/lib/repository")
  return safeGetWorkflows(userId)
}

export async function deleteWorkflow(id: string) {
  const { userId } = await auth()
  if (!userId) throw new Error("Unauthorized")

  await db.workflow.delete({
    where: { id, userId },
  })

  revalidatePath("/workflows")
}

export async function triggerWorkflow(workflowId: string) {
  const { userId } = await auth()
  if (!userId) throw new Error("Unauthorized")

  const workflow = await db.workflow.findUnique({
    where: { id: workflowId, userId }
  })
  if (!workflow) throw new Error("Workflow not found")

  // 1. Create local execution
  const execution = await db.execution.create({
    data: {
      workflowId,
      status: "Executing"
    }
  })

  // Update workflow status
  await db.workflow.update({
    where: { id: workflowId },
    data: { status: "Executing" }
  })

  // 2. Submit proof onchain (async simulation)
  try {
    const { txHash, proofHash } = await submitExecutionProofOnchain(execution.id, workflowId)
    
    await db.execution.update({
      where: { id: execution.id },
      data: {
        txHash,
        proofHash,
        status: "Completed",
        completedAt: new Date()
      }
    })

    await db.workflow.update({
      where: { id: workflowId },
      data: { status: "Confirmed Onchain" }
    })
  } catch (error) {
    await db.execution.update({
      where: { id: execution.id },
      data: { status: "Failed", completedAt: new Date() }
    })
    await db.workflow.update({
      where: { id: workflowId },
      data: { status: "Failed" }
    })
  }

  revalidatePath("/workflows")
  revalidatePath("/automation-center")
  revalidatePath("/executions")
  revalidatePath("/explorer")
  revalidatePath("/analytics")
  
  return { success: true }
}
