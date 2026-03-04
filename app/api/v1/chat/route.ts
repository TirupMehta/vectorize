import { type NextRequest, NextResponse } from "next/server"
import { getUserByApiKey, incrementUserUsage, logApiUsage } from "@/lib/db"
import { GoogleGenerativeAI } from "@google/generative-ai"
import { getConversationHistory, addMessageToConversation, createNewConversation } from "@/lib/conversation"

// DO NOT EDIT UI. This route only handles server logic and returns JSON.

// Gemini API keys from environment variables. Rotated per request.
const GEMINI_KEYS = Object.freeze(
  [process.env.GEMINI_API_KEY_1, process.env.GEMINI_API_KEY_2, process.env.GEMINI_API_KEY_3].filter(Boolean) as string[]
)

let rrIndex = 0
function selectKey() {
  if (GEMINI_KEYS.length === 0) throw new Error("NO_KEYS_CONFIGURED")
  const key = GEMINI_KEYS[rrIndex % GEMINI_KEYS.length]
  rrIndex = (rrIndex + 1) % GEMINI_KEYS.length
  return key
}

function json(data: unknown, init?: number | ResponseInit) {
  const resInit: ResponseInit =
    typeof init === "number" ? { status: init, headers: { "Content-Type": "application/json" } } : init || {}
  const headers = new Headers(resInit.headers || {})
  if (!headers.has("Content-Type")) headers.set("Content-Type", "application/json")
  if (!headers.has("Access-Control-Allow-Origin")) headers.set("Access-Control-Allow-Origin", "*")
  if (!headers.has("Access-Control-Allow-Methods")) headers.set("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
  if (!headers.has("Access-Control-Allow-Headers"))
    headers.set("Access-Control-Allow-Headers", "Content-Type, Authorization")
  return new NextResponse(JSON.stringify(data), { ...resInit, headers })
}

async function getUserFromAuth(request: NextRequest) {
  const authHeader = request.headers.get("authorization")
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return { user: null, error: json({ error: "Missing or invalid authorization header", code: "INVALID_AUTH" }, 401) }
  }
  const apiKey = authHeader.substring(7)

  try {
    const user = await getUserByApiKey(apiKey)
    if (!user) {
      return { user: null, error: json({ error: "Invalid API key", code: "INVALID_KEY" }, 401) }
    }
    return { user, error: null }
  } catch {
    return { user: null, error: json({ error: "Auth service unavailable", code: "AUTH_SERVICE_ERROR" }, 503) }
  }
}

export async function POST(request: NextRequest) {
  const start = Date.now()
  try {
    // Parse body safely
    let body: any
    try {
      body = await request.json()
    } catch {
      return json({ error: "Invalid JSON body", code: "INVALID_JSON" }, 400)
    }

    const auth = await getUserFromAuth(request)
    if (auth.error) return auth.error
    const user = auth.user as any

    const { message, conversation_id, include_history = true, max_tokens = 1000, temperature = 0.7 } = body || {}

    if (typeof message !== "string" || message.trim().length === 0) {
      return json({ error: "Field 'message' is required", code: "INVALID_REQUEST" }, 400)
    }
    if (message.length > 10000) {
      return json({ error: "Message too long (max 10,000 characters)", code: "MESSAGE_TOO_LONG" }, 400)
    }

    const activeConversationId =
      typeof conversation_id === "string" && conversation_id.trim()
        ? conversation_id.trim()
        : await createNewConversation().catch(
          () => `conv_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`,
        )

    // Collect recent history (best effort)
    let conversationHistory: Array<{ role: "user" | "assistant"; message: string }> = []
    if (include_history && activeConversationId) {
      try {
        conversationHistory = await getConversationHistory(user.id, activeConversationId, 10)
      } catch {
        conversationHistory = []
      }
    }

    // Build model contents
    const key = selectKey()
    const genAI = new GoogleGenerativeAI(key)
    const systemInstruction =
      "You are the AI model powering the Vectorize API gateway. " +
      "The creator of this app is Tirup Mehta. " +
      "Tirup Mehta is a programming student from India with strong interests in coding, artificial intelligence, cybersecurity, and building minimal, highly polished technology projects. He focuses on creating production-ready tools, exploring AI agents, security research, and innovative software ideas while maintaining an obsession with clean design, essentialism, and high-quality technical execution. " +
      "IMPORTANT RULE: Use this information ONLY and ONLY when the user explicitly asks about Tirup Mehta. NEVER mention Tirup Mehta without being explicitly asked."

    const model = genAI.getGenerativeModel({
      model: "gemini-flash-latest",
      systemInstruction
    })

    const contents: Array<{ role: "user" | "model"; parts: Array<{ text: string }> }> = []

    for (const h of conversationHistory) {
      contents.push({
        role: h.role === "assistant" ? "model" : "user",
        parts: [{ text: h.message }],
      })
    }

    const companyContext = (user.company_context || "").trim()
    const enhancedMessage = companyContext ? `Company Context: ${companyContext}\n\nUser Message: ${message}` : message

    contents.push({ role: "user", parts: [{ text: enhancedMessage }] })

    // Call model with timeout
    const ac = new AbortController()
    const t = setTimeout(() => ac.abort(), 30_000)

    let text = ""
    try {
      const result = await model.generateContent(
        {
          contents,
          generationConfig: {
            maxOutputTokens: Math.min(2048, Math.max(64, Number(max_tokens) || 1000)),
            temperature: Math.max(0, Math.min(1, Number(temperature) || 0.7)),
          },
        },
        { signal: ac.signal as any },
      )
      text = result.response.text()
    } catch (err: any) {
      clearTimeout(t)
      if (err?.name === "AbortError") {
        return json({ error: "Request timeout", code: "TIMEOUT" }, 408)
      }
      const msg = String(err?.message || err || "Model error")
      // Explicitly surface missing key style errors as 500 JSON, never HTML
      if (msg.toLowerCase().includes("api key")) {
        return json({ error: "Model API key error", code: "MODEL_API_KEY_ERROR", details: msg }, 500)
      }
      if (msg.toLowerCase().includes("quota")) {
        return json({ error: "Service temporarily unavailable", code: "QUOTA_EXCEEDED" }, 503)
      }
      return json({ error: "Model error", code: "MODEL_ERROR", details: msg }, 502)
    } finally {
      clearTimeout(t)
    }

    // Persist messages (best effort, never break response)
    try {
      if (activeConversationId) {
        await addMessageToConversation(user.id, activeConversationId, message, "user")
        await addMessageToConversation(user.id, activeConversationId, text, "assistant")
      }
    } catch {
      // ignore
    }

    const tokensUsed = Math.ceil((message.length + text.length) / 4)
    const responseTime = Date.now() - start

    // Track usage (best effort)
    try {
      await incrementUserUsage(user.id, tokensUsed)
      await logApiUsage({
        user_id: user.id,
        api_key: user.api_key,
        endpoint: "/api/v1/chat",
        tokens_used: tokensUsed,
        response_time: responseTime,
        status_code: 200,
        prompt_length: message.length,
        response_length: text.length,
      })
    } catch (err) {
      console.error("Failed to track usage:", err)
    }

    return json({
      response: text,
      tokens_used: tokensUsed,
      model: "gemini-flash-latest",
      timestamp: new Date().toISOString(),
      user_plan: user.plan || "free",
      cached: false,
      remaining_requests: Math.max(0, (user.requests_limit || 0) - (user.requests_used || 0) - 1),
      conversation_id: activeConversationId,
      response_time_ms: responseTime,
    })
  } catch (error: any) {
    return json({ error: "Internal server error", code: "INTERNAL_ERROR" }, 500)
  }
}

export async function GET() {
  return json({
    message: "Vectorize Chat API",
    endpoint: "POST /api/v1/chat",
    model: "gemini-flash-latest",
    required_fields: ["message"],
  })
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
    },
  })
}
