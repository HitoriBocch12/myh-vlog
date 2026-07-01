import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import fs from "fs";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Support JSON request body
  app.use(express.json());

  // API routes FIRST
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // GET /api/videos - returns all videos from src/data.ts or bilibili_videos_full.json
  app.get("/api/videos", (req, res) => {
    try {
      const fullPath = path.join(process.cwd(), "bilibili_videos_full.json");
      if (fs.existsSync(fullPath)) {
        const fullData = JSON.parse(fs.readFileSync(fullPath, "utf8"));
        const formattedVideos = fullData.map((v: any, index: number) => {
          const dateOnly = v.publish_time.split(" ")[0];
          return {
            id: String(index + 1),
            title: v.title,
            date: dateOnly,
            bilibiliUrl: v.url,
            coverUrl: v.pic,
            description: v.description || ""
          };
        });
        // Sort descending by date
        formattedVideos.sort((a: any, b: any) => b.date.localeCompare(a.date));
        res.json(formattedVideos);
      } else {
        res.status(404).json({ error: "bilibili_videos_full.json not found" });
      }
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // POST /api/videos - adds a new video
  app.post("/api/videos", (req, res) => {
    try {
      const { password, title, date, bilibiliUrl, coverUrl, description } = req.body;

      // Check admin password from environment variable or fallback to "myh-vlog"
      const expectedPassword = process.env.ADMIN_PASSWORD || "myh-vlog";
      if (password !== expectedPassword) {
        return res.status(401).json({ error: "Incorrect Admin Password" });
      }

      if (!title || !date || !bilibiliUrl || !coverUrl) {
        return res.status(400).json({ error: "Missing required fields" });
      }

      const fullPath = path.join(process.cwd(), "bilibili_videos_full.json");
      let fullData = [];
      if (fs.existsSync(fullPath)) {
        fullData = JSON.parse(fs.readFileSync(fullPath, "utf8"));
      }

      // Add the new video element to fullData
      const newVideo = {
        title,
        publish_time: `${date} 00:00:00`,
        url: bilibiliUrl,
        pic: coverUrl,
        description: description || ""
      };

      fullData.push(newVideo);

      // Save to bilibili_videos_full.json
      fs.writeFileSync(fullPath, JSON.stringify(fullData, null, 2), "utf8");

      // Regenerate src/data.ts
      const formattedVideos = fullData.map((v: any, index: number) => {
        const dateOnly = v.publish_time.split(" ")[0];
        return {
          id: String(index + 1),
          title: v.title,
          date: dateOnly,
          bilibiliUrl: v.url,
          coverUrl: v.pic,
          description: v.description || ""
        };
      });

      // Sort descending by date
      formattedVideos.sort((a: any, b: any) => b.date.localeCompare(a.date));

      const fileContent = `import { Video } from "./types";\n\nexport const INITIAL_VIDEOS: Video[] = ${JSON.stringify(formattedVideos, null, 2)};\n`;
      fs.writeFileSync(path.join(process.cwd(), "src/data.ts"), fileContent, "utf8");

      res.json({ success: true, count: fullData.length });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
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
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
