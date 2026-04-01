const express = require('express');
const cors = require('cors');
const cron = require('node-cron');
const db = require('./database/db');
const { getDailyTrend } = require('./services/trendService');
const { generateArticle } = require('./services/aiService');
const { fetchImageForTopic } = require('./services/imageService');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// API Endpoints
app.get('/api/posts', (req, res) => {
    db.all("SELECT * FROM posts ORDER BY createdAt DESC", [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json({ posts: rows });
    });
});

app.get('/api/posts/:id', (req, res) => {
    db.get("SELECT * FROM posts WHERE id = ?", [req.params.id], (err, row) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (!row) return res.status(404).json({ error: "Post not found" });
        res.json({ post: row });
    });
});

// Manual trigger for testing
app.post('/api/trigger-generation', async (req, res) => {
    try {
        await generateAndSavePost();
        res.json({ success: true, message: "Generation triggered successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// The core automation pipeline function
async function generateAndSavePost() {
    console.log(`[${new Date().toISOString()}] Starting automated post generation...`);
    try {
        // 1. Get Trend
        const topic = await getDailyTrend();
        console.log(`[1/3] Topic selected: ${topic}`);

        // 2. Generate Article
        const { title, content } = await generateArticle(topic);
        console.log(`[2/3] Article generated for: ${title}`);

        // 3. Get Image
        const imageUrl = await fetchImageForTopic(topic);
        console.log(`[3/3] Image fetched: ${imageUrl}`);

        // 4. Save to DB
        return new Promise((resolve, reject) => {
            const query = `INSERT INTO posts (title, content, imageUrl) VALUES (?, ?, ?)`;
            db.run(query, [title, content, imageUrl], function(err) {
                if (err) {
                    console.error("Error saving post to DB", err);
                    reject(err);
                } else {
                    console.log(`Success! Post saved with ID: ${this.lastID}`);
                    resolve(this.lastID);
                }
            });
        });
    } catch (error) {
        console.error("Pipeline failed:", error);
        throw error;
    }
}

// Scheduled Cron Job: Run every 6 hours (for example)
// "0 */6 * * *"
// For this demo, let's just log it and the user can trigger it via the UI
cron.schedule('0 */6 * * *', () => {
    console.log('Running scheduled cron job...');
    generateAndSavePost();
});

// Initial dummy generation if DB is empty to show something immediately
setTimeout(() => {
    db.get("SELECT COUNT(*) as count FROM posts", async (err, row) => {
         if (!err && row.count === 0) {
             console.log("Database is empty. Generating initial seed posts...");
             await generateAndSavePost();
             await generateAndSavePost();
         }
    });
}, 2000);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
