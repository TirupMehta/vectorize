const { neon } = require("@neondatabase/serverless");
require("dotenv").config({ path: "./.env" });

async function updateKeys() {
    try {
        const sql = neon(process.env.DATABASE_URL);

        // 1. Fetch all API Keys
        const users = await sql`SELECT id, email, api_key FROM users WHERE api_key LIKE 'begins_%'`;
        console.log(`Found ${users.length} legacy keys to migrate.`);

        // 2. Loop through and forcefully update replacing 'begins_' with 'vectorize_'
        for (const user of users) {
            const oldKey = user.api_key;
            const newKey = oldKey.replace("begins_", "vectorize_");

            console.log(`Migrating: ${user.email}`);
            console.log(`Old Key: ${oldKey}`);
            console.log(`New Key: ${newKey}`);

            await sql`UPDATE users SET api_key = ${newKey} WHERE id = ${user.id}`;

            // Let's also update the api_usage table to keep logs intact
            await sql`UPDATE api_usage SET api_key = ${newKey} WHERE api_key = ${oldKey}`;
            console.log(`✅ Successfully updated ${user.email}`);
        }

        console.log("Database Migration Complete!");

    } catch (e) {
        console.error("Migration Error:", e);
    }
}

updateKeys();
