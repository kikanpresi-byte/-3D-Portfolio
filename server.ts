import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // In-memory simple database
  let projects = [
    {
      id: "1",
      title: "Neon E-Commerce",
      description: "A futuristic online shopping experience built with Next.js and Stripe. Fully responsive with smooth animations.",
      imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1000&auto=format&fit=crop",
      link: "https://example.com/neon"
    },
    {
      id: "2",
      title: "Data Visualization AI",
      description: "Interactive dashboard providing AI insights via real-time charts and data aggregation pipelines.",
      imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop",
      link: "https://example.com/ai"
    },
    {
      id: "3",
      title: "Virtual Reality World",
      description: "Immersive VR environment designed for social interactions, featuring spatial audio and custom avatars.",
      imageUrl: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?q=80&w=1000&auto=format&fit=crop",
      link: "https://example.com/vr"
    },
    {
      id: "4",
      title: "FinTech Mobile App",
      description: "Secure, performant banking app interface featuring fast transactions and live crypto tracking.",
      imageUrl: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1000&auto=format&fit=crop",
      link: "https://example.com/fintech"
    }
  ];

  // API Routes
  app.get("/api/projects", (req, res) => {
    res.json(projects);
  });

  app.post("/api/projects", (req, res) => {
    const newProj = {
      id: Date.now().toString(),
      ...req.body
    };
    projects.push(newProj);
    res.json(newProj);
  });

  app.put("/api/projects/:id", (req, res) => {
    const index = projects.findIndex(p => p.id === req.params.id);
    if (index > -1) {
      projects[index] = { ...projects[index], ...req.body };
      res.json(projects[index]);
    } else {
      res.status(404).json({ error: "Project not found" });
    }
  });

  app.delete("/api/projects/:id", (req, res) => {
    projects = projects.filter(p => p.id !== req.params.id);
    res.json({ success: true });
  });

  // Vite Middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
