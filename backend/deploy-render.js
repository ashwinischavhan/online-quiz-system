const fs = require('fs');

async function deployRender() {
  const apiKey = "rnd_vjXAIPj4PGMp55pRREL1ZtrBsYzg"; // from .env
  const headers = {
    'Authorization': `Bearer ${apiKey}`,
    'Accept': 'application/json',
    'Content-Type': 'application/json'
  };

  const payload = {
    type: "web_service",
    name: "online-quiz-system-backend",
    repo: "https://github.com/ashwinischavhan/Online-quiz-system",
    branch: "main",
    rootDir: "backend",
    env: "python",
    buildCommand: "pip install -r requirements.txt",
    startCommand: "uvicorn main:app --host 0.0.0.0 --port $PORT",
    autoDeploy: "yes"
  };

  try {
    const res = await fetch("https://api.render.com/v1/services", {
      method: 'POST',
      headers,
      body: JSON.stringify(payload)
    });

    const data = await res.json();
    if (!res.ok) {
        console.error("Failed to deploy to Render:", data);
        if (data.message && data.message.includes("already exists")) {
           console.log("Service might already exist.");
        }
    } else {
        console.log("Successfully created Render service!");
        console.log(`Service URL: ${data.service.serviceDetails.url}`);
        console.log(`Dashboard URL: https://dashboard.render.com/web/${data.service.id}`);
    }
  } catch (err) {
    console.error("Render API error:", err);
  }
}

deployRender();
