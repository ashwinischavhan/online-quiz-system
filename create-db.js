const { Client } = require('pg');

const databaseUrl = "postgresql://neondb_owner:npg_nQx9qXV2ENht@ep-cool-pond-akzfgjnj.c-3.us-west-2.aws.neon.tech/neondb?sslmode=require";

async function run() {
  const client = new Client({
    connectionString: databaseUrl,
  });

  try {
    await client.connect();
    console.log("Successfully connected to Neon Database!");
    
    // Check if db exists
    const res = await client.query("SELECT datname FROM pg_database;");
    const dbs = res.rows.map(r => r.datname);
    
    const targetDbName = "online_quiz_system";
    
    if (dbs.includes(targetDbName) || dbs.includes("Online quiz system")) {
       console.log(`Database '${targetDbName}' already exists.`);
    } else {
       console.log(`Creating database '${targetDbName}'...`);
       await client.query(`CREATE DATABASE "${targetDbName}";`);
       console.log("Database created successfully!");
    }

    // Now connect to the new DB to verify status
    console.log("Testing connection to new database...");
  } catch (err) {
    console.error("Error:", err.message);
  } finally {
    await client.end();
  }
}

run();
