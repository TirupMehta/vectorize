import { sql } from "./db"

export interface ConversationMessage {
  id: string
  user_id: string
  conversation_id: string
  message: string
  role: "user" | "assistant"
  created_at: string
  metadata?: Record<string, any>
}

export async function getConversationHistory(
  userId: string,
  conversationId: string,
  limit = 20,
): Promise<ConversationMessage[]> {
  try {
    const rows = await sql`
      SELECT * FROM conversation_history
      WHERE user_id = ${userId} AND conversation_id = ${conversationId}
      ORDER BY created_at ASC
      LIMIT ${limit}
    `
    return rows as ConversationMessage[]
  } catch (error) {
    console.error("Error fetching conversation history:", error)
    return []
  }
}

export async function addMessageToConversation(
  userId: string,
  conversationId: string,
  message: string,
  role: "user" | "assistant",
  metadata?: Record<string, any>,
): Promise<ConversationMessage | null> {
  try {
    const rows = await sql`
      INSERT INTO conversation_history (user_id, conversation_id, message, role, metadata)
      VALUES (${userId}, ${conversationId}, ${message}, ${role}, ${JSON.stringify(metadata || {})})
      RETURNING *
    `

    if (rows.length === 0) return null
    return rows[0] as ConversationMessage
  } catch (error) {
    console.error("Error adding message to conversation:", error)
    return null
  }
}

export async function createNewConversation(): Promise<string> {
  return crypto.randomUUID()
}

export async function getUserConversations(userId: string): Promise<string[]> {
  try {
    const rows = await sql`
      SELECT DISTINCT conversation_id FROM conversation_history
      WHERE user_id = ${userId}
      ORDER BY conversation_id
    `
    return rows.map((row) => row.conversation_id as string)
  } catch (error) {
    console.error("Error fetching user conversations:", error)
    return []
  }
}

export async function deleteConversation(userId: string, conversationId: string): Promise<boolean> {
  try {
    await sql`
      DELETE FROM conversation_history
      WHERE user_id = ${userId} AND conversation_id = ${conversationId}
    `
    return true
  } catch (error) {
    console.error("Error deleting conversation:", error)
    return false
  }
}
