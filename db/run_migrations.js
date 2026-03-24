const { Client } = require('pg');
const fs = require('fs');
const path = require('path');

const databaseUrl = "postgresql://neondb_owner:npg_nQx9qXV2ENht@ep-cool-pond-akzfgjnj.c-3.us-west-2.aws.neon.tech/online_quiz_system?sslmode=require";

async function runMigrations() {
  const client = new Client({ connectionString: databaseUrl });

  try {
    await client.connect();
    console.log("Connected to Neon DB. Running migrations...");

    const sqlPath = path.join(__dirname, '01_create_users_table.sql');
    const sql = fs.readFileSync(sqlPath, 'utf8');

    await client.query(sql);
    console.log("Successfully created `users` table!");
    
    // Verify
    const res = await client.query("SELECT COUNT(*) FROM users;");
    console.log(`Current users count: ${res.rows[0].count}`);
  } catch (err) {
    console.error("Migration failed:", err.message);
  } finally {
    await client.end();
  }
}

runMigrations();
