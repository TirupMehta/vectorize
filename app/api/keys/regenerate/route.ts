import { type NextRequest, NextResponse } from "next/server"
import { randomBytes } from "crypto"
import { getUserByApiKey, updateUserApiKey } from "@/lib/db"

function generateApiKey(): string {
    const prefix = "vectorize_"
    const randomPart = randomBytes(16).toString("hex")
    return prefix + randomPart
}

export async function POST(request: NextRequest) {
    try {
        const authHeader = request.headers.get("authorization")
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return NextResponse.json({ error: "Missing authorization header" }, { status: 401 })
        }

        const currentApiKey = authHeader.substring(7)

        // Verify the current key exists
        const user = await getUserByApiKey(currentApiKey)
        if (!user) {
            return NextResponse.json({ error: "Invalid API key" }, { status: 401 })
        }

        // Generate and save the new key
        const newApiKey = generateApiKey()
        const updatedUser = await updateUserApiKey(currentApiKey, newApiKey)

        if (!updatedUser) {
            return NextResponse.json({ error: "Failed to regenerate API key" }, { status: 500 })
        }

        return NextResponse.json({
            api_key: updatedUser.api_key,
            message: "API key regenerated successfully",
        })
    } catch (error) {
        console.error("Key regeneration error:", error)
        return NextResponse.json({ error: "Internal server error" }, { status: 500 })
    }
}
