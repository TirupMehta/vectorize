import { getUserByApiKey, sql } from "@/lib/db"
import { type NextRequest, NextResponse } from "next/server"
import { getCompanyProfile, createCompanyProfile, updateCompanyProfile } from "@/lib/company"

export async function GET(request: NextRequest) {
  const authHeader = request.headers.get("authorization")
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return new NextResponse(JSON.stringify({ error: "Missing or invalid authorization header" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    })
  }

  const apiKey = authHeader.substring(7)

  // Get user from database
  const user = await getUserByApiKey(apiKey)

  if (!user) {
    return new NextResponse(JSON.stringify({ error: "Invalid API key" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    })
  }

  try {
    const profile = await getCompanyProfile(user.id)

    return new NextResponse(
      JSON.stringify({
        profile,
        company_context: user.company_context,
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      },
    )
  } catch (err: any) {
    console.error("Failed to get company profile:", err)
    return new NextResponse(JSON.stringify({ error: err.message || "Failed to get company profile" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    })
  }
}

export async function POST(request: NextRequest) {
  const authHeader = request.headers.get("authorization")
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return new NextResponse(JSON.stringify({ error: "Missing or invalid authorization header" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    })
  }

  const apiKey = authHeader.substring(7)

  // Get user from database
  const user = await getUserByApiKey(apiKey)

  if (!user) {
    return new NextResponse(JSON.stringify({ error: "Invalid API key" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    })
  }

  try {
    const body = await request.json()
    const {
      company_name,
      company_description,
      industry,
      website,
      founded_year,
      employee_count,
      headquarters,
      target_market,
      key_products,
      competitors,
      unique_value_props,
      current_challenges,
      company_context,
    } = body

    if (!company_name) {
      return new NextResponse(JSON.stringify({ error: "Company name is required" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      })
    }

    // Check if company profile already exists
    const existingProfile = await getCompanyProfile(user.id)

    if (existingProfile) {
      // Update existing profile
      const updatedProfile = await updateCompanyProfile(user.id, {
        company_name,
        company_description,
        industry,
        website,
        founded_year,
        employee_count,
        headquarters,
        target_market,
        key_products,
        competitors,
        unique_value_props,
        current_challenges,
      })

      if (!updatedProfile) {
        return new NextResponse(JSON.stringify({ error: "Failed to update company profile" }), {
          status: 500,
          headers: { "Content-Type": "application/json" },
        })
      }

      // Update user company context
      await sql`UPDATE users SET company_context = ${company_context} WHERE id = ${user.id}`

      return new NextResponse(
        JSON.stringify({
          profile: updatedProfile,
          company_context,
          message: "Company profile updated",
        }),
        {
          status: 200,
          headers: { "Content-Type": "application/json" },
        },
      )
    } else {
      // Create new profile
      const newProfile = await createCompanyProfile(user.id, {
        company_name,
        company_description,
        industry,
        website,
        founded_year,
        employee_count,
        headquarters,
        target_market,
        key_products,
        competitors,
        unique_value_props,
        current_challenges,
        company_context,
      })

      if (!newProfile) {
        return new NextResponse(JSON.stringify({ error: "Failed to create company profile" }), {
          status: 500,
          headers: { "Content-Type": "application/json" },
        })
      }

      // Update user company context
      await sql`UPDATE users SET company_context = ${company_context} WHERE id = ${user.id}`

      return new NextResponse(
        JSON.stringify({
          profile: newProfile,
          company_context,
          message: "Company profile created",
        }),
        {
          status: 201,
          headers: { "Content-Type": "application/json" },
        },
      )
    }
  } catch (err: any) {
    console.error("Failed to update company profile:", err)
    return new NextResponse(JSON.stringify({ error: err.message || "Failed to update company profile" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    })
  }
}
