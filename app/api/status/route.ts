import { NextResponse } from "next/server"
import { sql } from "@/lib/db"
import { getSystemHealth } from "@/lib/monitoring"

export async function GET() {
  try {
    // Get basic stats
    const userCountRows = await sql`SELECT COUNT(*) as count FROM users`

    const todayUsageRows = await sql`
      SELECT COUNT(*) as request_count, COALESCE(SUM(tokens_used), 0) as total_tokens
      FROM api_usage
      WHERE created_at >= ${new Date().toISOString().split("T")[0] + "T00:00:00.000Z"}::timestamptz
    `

    const totalUsers = Number(userCountRows[0]?.count || 0)
    const totalRequests = Number(todayUsageRows[0]?.request_count || 0)
    const totalTokens = Number(todayUsageRows[0]?.total_tokens || 0)

    const systemHealth = getSystemHealth()

    return NextResponse.json({
      status: "operational",
      uptime: process.uptime(),
      stats: {
        total_users: totalUsers,
        requests_today: totalRequests,
        tokens_today: totalTokens,
        requests_per_minute: systemHealth.requests_per_minute,
        avg_response_time: systemHealth.avg_response_time_ms,
        error_rate: systemHealth.error_rate_percent,
      },
      services: {
        api: systemHealth.status,
        database: "operational",
        cache: "operational",
      },
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error("Status check failed:", error)
    return NextResponse.json(
      {
        status: "degraded",
        error: "Failed to fetch system status",
      },
      { status: 500 },
    )
  }
}
