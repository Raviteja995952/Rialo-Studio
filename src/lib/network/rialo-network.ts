// This file provides an abstraction layer for the Rialo Devnet.
// It uses mock data currently, but is designed to be easily swapped 
// out for the real Rialo SDK when available.

import crypto from 'crypto'

export interface OnchainWorkflowResponse {
  workflowHash: string
  txHash: string
}

export interface OnchainExecutionResponse {
  txHash: string
  proofHash: string
}

/**
 * Registers a new Workflow onto the Rialo Devnet.
 * @param workflowId The internal database ID of the workflow.
 * @param data The workflow configuration data.
 * @returns Mocked workflow hash and transaction hash.
 */
export async function registerWorkflowOnchain(
  workflowId: string, 
  data: any
): Promise<OnchainWorkflowResponse> {
  // Simulate network latency
  await new Promise(resolve => setTimeout(resolve, 800))
  
  // Generate deterministic mock hashes for demonstration
  const workflowHash = `0xw_${crypto.createHash('sha256').update(workflowId + "wf").digest('hex').slice(0, 40)}`
  const txHash = `0x${crypto.createHash('sha256').update(workflowId + "tx").digest('hex')}`

  return { workflowHash, txHash }
}

/**
 * Commits a Reactive Execution Proof to the Rialo Devnet.
 * @param executionId The internal database ID of the execution.
 * @param workflowId The ID of the workflow that was executed.
 * @returns Mocked transaction hash and proof hash.
 */
export async function submitExecutionProofOnchain(
  executionId: string,
  workflowId: string
): Promise<OnchainExecutionResponse> {
  // Simulate network latency
  await new Promise(resolve => setTimeout(resolve, 600))
  
  const proofHash = `0xp_${crypto.createHash('sha256').update(executionId + "proof").digest('hex').slice(0, 40)}`
  const txHash = `0x${crypto.createHash('sha256').update(executionId + "tx").digest('hex')}`

  return { txHash, proofHash }
}
