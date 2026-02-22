import express from "express";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import fetch from "node-fetch";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API route for Facebook Conversion API
  app.post("/api/fb-event", async (req, res) => {
    const { eventName, eventId, userData, customData } = req.body;
    
    const pixelId = process.env.FB_PIXEL_ID || "2247441972433504";
    const accessToken = process.env.FB_ACCESS_TOKEN;

    if (!accessToken) {
      console.error("FB_ACCESS_TOKEN is missing");
      return res.status(500).json({ error: "FB_ACCESS_TOKEN is missing" });
    }

    const payload = {
      data: [
        {
          event_name: eventName,
          event_time: Math.floor(Date.now() / 1000),
          action_source: "website",
          event_id: eventId,
          user_data: {
            client_ip_address: req.ip,
            client_user_agent: req.headers["user-agent"],
            ...userData
          },
          custom_data: customData
        }
      ]
    };

    try {
      const fbResponse = await fetch(
        `https://graph.facebook.com/v18.0/${pixelId}/events?access_token=${accessToken}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        }
      );

      const result = await fbResponse.json();
      res.json(result);
    } catch (error) {
      console.error("Error sending FB event:", error);
      res.status(500).json({ error: "Failed to send FB event" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static("dist"));
    app.get("*", (req, res) => {
      res.sendFile("dist/index.html", { root: "." });
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
