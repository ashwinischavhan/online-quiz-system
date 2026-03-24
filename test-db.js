const { Client } = require('pg');

const databaseUrl = "postgresql://neondb_owner:npg_nQx9qXV2ENht@ep-cool-pond-akzfgjnj.c-3.us-west-2.aws.neon.tech/online_quiz_system?sslmode=require";

async function testConnection() {
  const client = new Client({
    connectionString: databaseUrl,
  });

  try {
    await client.connect();
    console.log("Successfully connected to Neon Database!");
    const res = await client.query('SELECT NOW()');
    console.log("Database time:", res.rows[0].now);
  } catch (err) {
    console.error("Error connecting to Neon Database:", err.message);
  } finally {
    await client.end();
  }
}

testConnection();
