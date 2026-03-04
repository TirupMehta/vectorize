import { sql } from "./db"

export interface CompanyProfile {
  id: string
  user_id: string
  company_name: string
  company_description?: string
  industry?: string
  website?: string
  founded_year?: number
  employee_count?: number
  headquarters?: string
  target_market?: string
  key_products?: string
  competitors?: string
  unique_value_props?: string
  current_challenges?: string
  company_context?: string
  created_at: string
  updated_at: string
}

export async function getCompanyProfile(userId: string): Promise<CompanyProfile | null> {
  const rows = await sql`SELECT * FROM company_profiles WHERE user_id = ${userId} LIMIT 1`

  if (rows.length === 0) {
    return null
  }

  return rows[0] as CompanyProfile
}

export async function createCompanyProfile(
  userId: string,
  profile: Omit<CompanyProfile, "id" | "user_id" | "created_at" | "updated_at">,
): Promise<CompanyProfile | null> {
  try {
    const rows = await sql`
      INSERT INTO company_profiles (
        user_id, company_name, company_description, industry, website,
        founded_year, employee_count, headquarters, target_market,
        key_products, competitors, unique_value_props, current_challenges, company_context
      )
      VALUES (
        ${userId}, ${profile.company_name}, ${profile.company_description ?? null},
        ${profile.industry ?? null}, ${profile.website ?? null},
        ${profile.founded_year ?? null}, ${profile.employee_count ?? null},
        ${profile.headquarters ?? null}, ${profile.target_market ?? null},
        ${profile.key_products ?? null}, ${profile.competitors ?? null},
        ${profile.unique_value_props ?? null}, ${profile.current_challenges ?? null},
        ${profile.company_context ?? null}
      )
      RETURNING *
    `

    if (rows.length === 0) return null
    return rows[0] as CompanyProfile
  } catch (error) {
    console.error("Error creating company profile:", error)
    return null
  }
}

export async function updateCompanyProfile(
  userId: string,
  profile: Partial<Omit<CompanyProfile, "id" | "user_id" | "created_at" | "updated_at">>,
): Promise<CompanyProfile | null> {
  try {
    const rows = await sql`
      UPDATE company_profiles
      SET
        company_name = COALESCE(${profile.company_name ?? null}, company_name),
        company_description = COALESCE(${profile.company_description ?? null}, company_description),
        industry = COALESCE(${profile.industry ?? null}, industry),
        website = COALESCE(${profile.website ?? null}, website),
        founded_year = COALESCE(${profile.founded_year ?? null}, founded_year),
        employee_count = COALESCE(${profile.employee_count ?? null}, employee_count),
        headquarters = COALESCE(${profile.headquarters ?? null}, headquarters),
        target_market = COALESCE(${profile.target_market ?? null}, target_market),
        key_products = COALESCE(${profile.key_products ?? null}, key_products),
        competitors = COALESCE(${profile.competitors ?? null}, competitors),
        unique_value_props = COALESCE(${profile.unique_value_props ?? null}, unique_value_props),
        current_challenges = COALESCE(${profile.current_challenges ?? null}, current_challenges),
        updated_at = NOW()
      WHERE user_id = ${userId}
      RETURNING *
    `

    if (rows.length === 0) return null
    return rows[0] as CompanyProfile
  } catch (error) {
    console.error("Error updating company profile:", error)
    return null
  }
}

export async function updateUserCompanyContext(userId: string, context: string): Promise<boolean> {
  try {
    await sql`
      UPDATE users
      SET company_context = ${context}, updated_at = NOW()
      WHERE id = ${userId}
    `
    return true
  } catch (error) {
    console.error("Error updating user company context:", error)
    return false
  }
}

export async function getUserCompanyContext(userId: string): Promise<string | null> {
  const rows = await sql`SELECT company_context FROM users WHERE id = ${userId} LIMIT 1`

  if (rows.length === 0) return null
  return rows[0].company_context
}
