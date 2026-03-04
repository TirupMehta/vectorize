import { type NextRequest, NextResponse } from "next/server"
import { sql } from "@/lib/db"

// Simple admin authentication (use proper auth in production)
function isAuthorized(request: NextRequest): boolean {
  const authHeader = request.headers.get("authorization")
  // Use a simple hardcoded admin key for now
  const adminKey = "vectorize_admin_key_123456"

  return authHeader === `Bearer ${adminKey}`
}

export async function GET(request: NextRequest) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    // Get user statistics
    const userRows = await sql`SELECT plan, created_at FROM users`

    // Get usage statistics for today
    const today = new Date().toISOString().split("T")[0]
    const usageRows = await sql`
      SELECT tokens_used, created_at FROM api_usage
      WHERE created_at >= ${`${today}T00:00:00.000Z`}::timestamptz
    `

    // Calculate metrics
    const totalUsers = userRows.length
    const usersByPlan = userRows.reduce(
      (acc, user) => {
        const plan = user.plan as string
        acc[plan] = (acc[plan] || 0) + 1
        return acc
      },
      {} as Record<string, number>,
    )

    const totalRequestsToday = usageRows.length
    const totalTokensToday = usageRows.reduce((sum, usage) => sum + (usage.tokens_used as number), 0)

    return NextResponse.json({
      users: {
        total: totalUsers,
        by_plan: usersByPlan,
      },
      usage: {
        requests_today: totalRequestsToday,
        tokens_today: totalTokensToday,
      },
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error("Admin stats error:", error)
    return NextResponse.json({ error: "Failed to fetch statistics" }, { status: 500 })
  }
}
