import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";
import Database from "better-sqlite3";
import dotenv from "dotenv";
import cors from "cors";
import sharp from "sharp";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Initialize SQLite Database
const db = new Database('imaginaria.db');
db.exec(`
  CREATE TABLE IF NOT EXISTS projects (
    id TEXT PRIMARY KEY,
    name TEXT,
    state TEXT,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS brand_assets (
    id TEXT PRIMARY KEY,
    name TEXT,
    type TEXT, -- 'logo', 'palette', 'asset'
    data TEXT, -- URL or JSON color palette
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

const app = express();
const PORT = process.env.PORT || 4001;

app.use(cors());
app.use(express.json({ limit: '50mb' }));

// Assets directory
const assetsDir = path.join(__dirname, "../assets");
if (!fs.existsSync(assetsDir)) {
    fs.mkdirSync(assetsDir, { recursive: true });
}
app.use("/assets", express.static(assetsDir));

// API Routes
app.get("/api/health", (req, res) => {
    res.json({ status: "ok", service: "backend-api" });
});

// --- Project Management ---
app.post("/api/projects/auto", (req, res) => {
    try {
        const { id, name, state } = req.body;
        const stmt = db.prepare(`
      INSERT INTO projects (id, name, state, updated_at) 
      VALUES (?, ?, ?, CURRENT_TIMESTAMP)
      ON CONFLICT(id) DO UPDATE SET 
      name=excluded.name, state=excluded.state, updated_at=CURRENT_TIMESTAMP
    `);
        stmt.run(id, name, JSON.stringify(state));
        res.json({ success: true });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to auto-save" });
    }
});

app.get("/api/projects/:id", (req, res) => {
    const stmt = db.prepare("SELECT * FROM projects WHERE id = ?");
    const project = stmt.get(req.params.id) as any;
    if (project) {
        res.json({ ...project, state: JSON.parse(project.state) });
    } else {
        res.status(404).json({ error: "Project not found" });
    }
});

// --- Export Tools (Multi-format) ---
app.post("/api/export", async (req, res) => {
    const { dataUrl, format, quality = 90 } = req.body;

    if (!dataUrl) {
        return res.status(400).json({ error: "No image data provided" });
    }

    try {
        // Convert dataURL to buffer
        const base64Data = dataUrl.replace(/^data:image\/\w+;base64,/, "");
        const buffer = Buffer.from(base64Data, 'base64');

        let processedBuffer;
        let contentType;
        let extension;

        switch (format.toLowerCase()) {
            case 'jpg':
            case 'jpeg':
                processedBuffer = await sharp(buffer).jpeg({ quality }).toBuffer();
                contentType = 'image/jpeg';
                extension = 'jpg';
                break;
            case 'webp':
                processedBuffer = await sharp(buffer).webp({ quality }).toBuffer();
                contentType = 'image/webp';
                extension = 'webp';
                break;
            case 'png':
            default:
                processedBuffer = await sharp(buffer).png().toBuffer();
                contentType = 'image/png';
                extension = 'png';
                break;
        }

        const filename = `export_${Date.now()}.${extension}`;
        const filePath = path.join(assetsDir, filename);
        fs.writeFileSync(filePath, processedBuffer);

        res.json({
            success: true,
            url: `/assets/${filename}`,
            filename: filename
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Export failed" });
    }
});

// --- Asset Management ---
app.get("/api/assets", (req, res) => {
    try {
        const files = fs.readdirSync(assetsDir);
        const images = files.filter(f => /\.(png|jpg|jpeg|svg|webp)$/i.test(f));
        res.json(images.map(f => `/assets/${f}`));
    } catch (err) {
        res.status(500).json({ error: "Failed to read assets" });
    }
});

app.post("/api/assets/upload", async (req, res) => {
    const { dataUrl, name, type = 'asset' } = req.body;
    if (!dataUrl) return res.status(400).json({ error: "No data provided" });

    try {
        const base64Data = dataUrl.replace(/^data:image\/\w+;base64,/, "");
        const buffer = Buffer.from(base64Data, 'base64');
        const extension = dataUrl.split(';')[0].split('/')[1];
        const filename = `brand_${Date.now()}.${extension}`;
        const filePath = path.join(assetsDir, filename);

        fs.writeFileSync(filePath, buffer);
        const url = `/assets/${filename}`;

        // Save to brand_assets table
        const id = `ba_${Date.now()}`;
        const stmt = db.prepare("INSERT INTO brand_assets (id, name, type, data) VALUES (?, ?, ?, ?)");
        stmt.run(id, name || filename, type, url);

        res.json({ success: true, url, id });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Upload failed" });
    }
});

// --- Brand Memory ---
app.get("/api/brand", (req, res) => {
    try {
        const stmt = db.prepare("SELECT * FROM brand_assets ORDER BY created_at DESC");
        const assets = stmt.all();
        res.json(assets);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch brand memory" });
    }
});

app.delete("/api/brand/:id", (req, res) => {
    try {
        const stmt = db.prepare("DELETE FROM brand_assets WHERE id = ?");
        stmt.run(req.params.id);
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: "Failed to delete asset" });
    }
});

app.listen(PORT, () => {
    console.log(`Backend API running on port ${PORT}`);
});
