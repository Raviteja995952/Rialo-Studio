import { db } from "@/lib/db"

export async function safeGetWorkflows(userId: string) {
  try {
    const workflows = await db.workflow.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
    })

    if (workflows.length === 0) {
      try {
        await seedDefaultData(userId)
        return await db.workflow.findMany({
          where: { userId },
          orderBy: { createdAt: "desc" },
        })
      } catch (seedError) {
        console.error("Failed to seed data:", seedError)
        return []
      }
    }

    return workflows
  } catch (error: any) {
    console.error("Safe DB Error (Workflows):", error.message)
    return []
  }
}

export async function safeGetExecutions(userId: string) {
  try {
    return await db.execution.findMany({
      where: { workflow: { userId } },
      orderBy: { startedAt: "desc" },
      include: { workflow: true }
    })
  } catch (error: any) {
    console.error("Safe DB Error (Executions):", error.message)
    return []
  }
}

export async function safeGetTransactions(userId: string) {
  try {
    return await db.transaction.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
    })
  } catch (error: any) {
    console.error("Safe DB Error (Transactions):", error.message)
    return []
  }
}

export async function safeGetAllWorkflowsForCron() {
  try {
    return await db.workflow.findMany({
      where: {
        status: {
          notIn: ["Executing"]
        }
      },
      include: {
        user: true
      }
    })
  } catch (error: any) {
    console.error("Safe DB Error (Cron Workflows):", error.message)
    return []
  }
}

async function seedDefaultData(userId: string) {
  // Ensure user exists first
  await db.user.upsert({
    where: { id: userId },
    update: {},
    create: {
      id: userId,
      email: `user_${userId}@example.com`,
      walletBalance: 1000,
    }
  })

  // Create a default workflow
  const wf = await db.workflow.create({
    data: {
      userId,
      name: "Low Treasury Alert",
      triggerType: "Treasury Balance",
      conditionType: "Less Than",
      conditionValue: "500",
      actionType: "Generate Alert",
      status: "Waiting",
    }
  })

  // Create a default transaction history
  await db.transaction.create({
    data: {
      userId,
      type: "Faucet Claim",
      amount: 1000,
    }
  })
}
