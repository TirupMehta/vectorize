const { neon } = require("@neondatabase/serverless")
const fs = require("fs")
const path = require("path")

/**
 * Split SQL content into individual statements.
 * Handles $$ delimited function bodies (won't split inside them).
 */
function splitStatements(sqlContent) {
  const statements = []
  let current = ""
  let inDollarQuote = false

  const lines = sqlContent.split("\n")
  for (const line of lines) {
    // Track $$ delimiters
    const dollarMatches = line.match(/\$\$/g)
    if (dollarMatches) {
      for (const _ of dollarMatches) {
        inDollarQuote = !inDollarQuote
      }
    }

    current += line + "\n"

    // Only split on semicolons outside $$ blocks
    if (!inDollarQuote && line.trimEnd().endsWith(";")) {
      const trimmed = current.trim()
      // Remove comments-only statements
      const withoutComments = trimmed.replace(/--.*$/gm, "").trim()
      if (withoutComments.length > 1) {
        statements.push(trimmed)
      }
      current = ""
    }
  }

  // Catch anything remaining
  const remaining = current.trim().replace(/--.*$/gm, "").trim()
  if (remaining.length > 1) {
    statements.push(current.trim())
  }

  return statements
}

async function setupDatabase() {
  const databaseUrl = process.env.DATABASE_URL

  if (!databaseUrl) {
    console.error("Missing DATABASE_URL environment variable")
    process.exit(1)
  }

  const sql = neon(databaseUrl)

  try {
    const scriptsDir = path.join(__dirname, "..", "scripts")
    const sqlFiles = fs
      .readdirSync(scriptsDir)
      .filter((file) => file.endsWith(".sql"))
      .sort()

    for (const file of sqlFiles) {
      console.log(`\nExecuting ${file}...`)
      const sqlContent = fs.readFileSync(path.join(scriptsDir, file), "utf8")
      const statements = splitStatements(sqlContent)

      let success = 0
      let errors = 0

      for (const stmt of statements) {
        try {
          await sql.query(stmt)
          success++
        } catch (err) {
          errors++
          const preview = stmt.substring(0, 60).replace(/\n/g, " ")
          console.error(`  ⚠ ${preview}... → ${err.message}`)
        }
      }

      console.log(`  ✅ ${file}: ${success} statements OK${errors ? `, ${errors} failed` : ""}`)
    }

    console.log("\n🎉 Database setup completed!")
  } catch (error) {
    console.error("Database setup failed:", error)
    process.exit(1)
  }
}

setupDatabase()
