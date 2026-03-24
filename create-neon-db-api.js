async function createDB() {
  const apiKey = "napi_1lse7i81vkjujz55b09sej81rqhys2t7sy76n1walxtd9n0mn6efpk7shfg5hwme";
  const headers = {
    'Authorization': `Bearer ${apiKey}`,
    'Accept': 'application/json',
    'Content-Type': 'application/json'
  };

  try {
    // 1. Get Projects
    const projRes = await fetch("https://console.neon.tech/api/v2/projects", { headers });
    const projData = await projRes.json();
    const proj = projData.projects.find(p => p.name === 'online-quiz-system' || p.name === 'Online quiz system');
    
    if (!proj) {
       console.log("Could not find project online-quiz-system");
       return;
    }
    const projectId = proj.id;
    
    // 2. Get Branches
    const branchRes = await fetch(`https://console.neon.tech/api/v2/projects/${projectId}/branches`, { headers });
    const branchData = await branchRes.json();
    const branchId = branchData.branches[0].id; // Default branch
    
    // 3. Create Database
    const dbName = "online_quiz_system";
    const body = JSON.stringify({
      database: { name: dbName, owner_name: "neondb_owner" },
      endpoints: [{ type: "read_write" }]
    });
    
    const dbRes = await fetch(`https://console.neon.tech/api/v2/projects/${projectId}/branches/${branchId}/databases`, {
       method: 'POST',
       headers,
       body: JSON.stringify({ database: { name: dbName, owner_name: "neondb_owner" } })
    });
    
    if (!dbRes.ok) {
       const errText = await dbRes.text();
       if (errText.includes("already exists")) {
          console.log(`Database '${dbName}' already exists in Neon project!`);
       } else {
          console.log("Error creating DB:", dbRes.status, errText);
       }
    } else {
       console.log(`Database '${dbName}' created successfully via Neon API!`);
    }
  } catch(e) {
    console.error(e);
  }
}
createDB();
