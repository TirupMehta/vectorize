import { neon, type NeonQueryFunction } from "@neondatabase/serverless"

// Lazy-initialize Neon serverless driver (avoids crash at build time when DATABASE_URL is not set)
let _sql: NeonQueryFunction<false, false> | null = null

export function sql(strings: TemplateStringsArray, ...values: any[]) {
    if (!_sql) {
        _sql = neon(process.env.DATABASE_URL!)
    }
    return _sql(strings, ...values)
}

// Database types
export interface User {
    id: string
    email: string
    api_key: string
    plan: "free" | "pro" | "unlimited" | "admin"
    requests_used: number
    requests_limit: number
    created_at: string
    updated_at: string
    last_request_at?: string
    stripe_customer_id?: string
    subscription_status?: string
    company_context?: string
}

export interface ApiUsage {
    id: string
    user_id: string
    api_key: string
    endpoint: string
    tokens_used: number
    response_time: number
    status_code: number
    created_at: string
    ip_address?: string
    user_agent?: string
    prompt_length?: number
    response_length?: number
}

// Database functions
export async function getUserByApiKey(apiKey: string): Promise<User | null> {
    const rows = await sql`SELECT * FROM users WHERE api_key = ${apiKey} LIMIT 1`

    if (rows.length === 0) {
        return null
    }

    return rows[0] as User
}

export async function getUserByEmail(email: string): Promise<User | null> {
    const rows = await sql`SELECT * FROM users WHERE email = ${email} LIMIT 1`

    if (rows.length === 0) {
        return null
    }

    return rows[0] as User
}

export async function createUser(email: string, apiKey: string): Promise<User | null> {
    try {
        const rows = await sql`
      INSERT INTO users (email, api_key, plan, requests_used, requests_limit)
      VALUES (${email}, ${apiKey}, 'free', 0, 100)
      RETURNING *
    `

        if (rows.length === 0) {
            return null
        }

        return rows[0] as User
    } catch (error) {
        console.error("Error creating user:", error)
        return null
    }
}

export async function incrementUserUsage(userId: string, tokensUsed: number): Promise<void> {
    try {
        await sql`
      UPDATE users
      SET requests_used = requests_used + 1,
          updated_at = NOW(),
          last_request_at = NOW()
      WHERE id = ${userId}
    `
    } catch (error) {
        console.error("Error updating user usage:", error)
    }
}

export async function logApiUsage(usage: Omit<ApiUsage, "id" | "created_at">): Promise<void> {
    try {
        await sql`
      INSERT INTO api_usage (user_id, api_key, endpoint, tokens_used, response_time, status_code, ip_address, user_agent, prompt_length, response_length, created_at)
      VALUES (${usage.user_id}, ${usage.api_key}, ${usage.endpoint}, ${usage.tokens_used}, ${usage.response_time}, ${usage.status_code}, ${usage.ip_address ?? null}, ${usage.user_agent ?? null}, ${usage.prompt_length ?? null}, ${usage.response_length ?? null}, NOW())
    `
    } catch (error) {
        console.error("Error logging API usage:", error)
    }
}

export async function getDailyStats(): Promise<{ users: number; requests: number; tokens: number }> {
    try {
        const userRows = await sql`
      SELECT COUNT(*) as count FROM users
      WHERE created_at >= CURRENT_DATE
    `

        const usageRows = await sql`
      SELECT COUNT(*) as request_count, COALESCE(SUM(tokens_used), 0) as total_tokens
      FROM api_usage
      WHERE created_at >= CURRENT_DATE
    `

        return {
            users: Number(userRows[0]?.count || 0),
            requests: Number(usageRows[0]?.request_count || 0),
            tokens: Number(usageRows[0]?.total_tokens || 0),
        }
    } catch (error) {
        console.error("Error fetching daily stats:", error)
        return { users: 0, requests: 0, tokens: 0 }
    }
}

// Update user's company context
export async function updateUserCompanyContext(userId: string, context: string): Promise<void> {
    await sql`UPDATE users SET company_context = ${context}, updated_at = NOW() WHERE id = ${userId}`
}

// Regenerate (rotate) a user's API key
export async function updateUserApiKey(oldApiKey: string, newApiKey: string): Promise<User | null> {
    const rows = await sql`
        UPDATE users
        SET api_key = ${newApiKey}, updated_at = NOW()
        WHERE api_key = ${oldApiKey}
        RETURNING *
    `
    if (rows.length === 0) return null
    return rows[0] as User
}
