const db = require('../config/db');
const { z } = require('zod');

// Projects
exports.getProjects = async (req, res, next) => {
    try {
        const { rows } = await db.query('SELECT * FROM projects ORDER BY created_at DESC');
        res.json({ success: true, data: rows });
    } catch (e) { next(e); }
};

// Blog
exports.getBlogPosts = async (req, res, next) => {
    try {
        const { rows } = await db.query('SELECT * FROM blog_posts ORDER BY published_at DESC');
        res.json({ success: true, data: rows });
    } catch (e) { next(e); }
};

// Reports
exports.getReports = async (req, res, next) => {
    try {
        const { rows } = await db.query("SELECT * FROM reports WHERE status = 'published' ORDER BY year DESC");
        res.json({ success: true, data: rows });
    } catch (e) { next(e); }
};

// Subscribe
exports.subscribe = async (req, res, next) => {
    try {
        const schema = z.object({ email: z.string().email() });
        const { email } = schema.parse(req.body);
        
        // Upsert logic (SQL puro power)
        const query = `
            INSERT INTO subscribers (email) VALUES ($1)
            ON CONFLICT (email) DO UPDATE SET is_active = TRUE
            RETURNING id
        `;
        await db.query(query, [email]);
        res.status(201).json({ success: true, message: "Inscrição realizada com sucesso!" });
    } catch (e) { next(e); }
};