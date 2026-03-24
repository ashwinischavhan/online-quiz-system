async function testApi() {
  const url = "https://console.neon.tech/api/v2/projects";
  const apiKey = "napi_1lse7i81vkjujz55b09sej81rqhys2t7sy76n1walxtd9n0mn6efpk7shfg5hwme";

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Accept': 'application/json'
      }
    });

    if (!response.ok) {
      console.error(`API Error: ${response.status} ${response.statusText}`);
      const text = await response.text();
      console.error(text);
      return;
    }

    const data = await response.json();
    console.log("Successfully connected to Neon API! Projects:");
    if (data.projects && data.projects.length > 0) {
      data.projects.forEach(p => console.log(`- ${p.name} (Region: ${p.region_id})`));
    } else {
      console.log("No projects found, but API connection is working.");
    }
  } catch (error) {
    console.error("Fetch error:", error);
  }
}

testApi();
