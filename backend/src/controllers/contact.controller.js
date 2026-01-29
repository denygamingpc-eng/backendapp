const db = require('../config/db');
const { z } = require('zod');
const logger = require('../utils/logger');

const contactSchema = z.object({
  name: z.string().min(3),
  email: z.string().email(),
  phone: z.string().optional(),
  subject: z.string().optional(),
  message: z.string().min(10)
});

exports.sendMessage = async (req, res, next) => {
  try {
    const validatedData = contactSchema.parse(req.body);
    const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;

    const query = `
      INSERT INTO contact_messages (name, email, phone, subject, message, ip_address)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING id, created_at
    `;
    
    const values = [
      validatedData.name,
      validatedData.email,
      validatedData.phone || null,
      validatedData.subject || 'Contato App',
      validatedData.message,
      ip
    ];

    const { rows } = await db.query(query, values);

    logger.info(`Nova mensagem de contato recebida: ${rows[0].id}`);

    res.status(201).json({
      success: true,
      data: rows[0],
      message: "Mensagem enviada com sucesso! Entraremos em contato em breve."
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ success: false, message: "Dados inválidos", errors: error.errors });
    }
    next(error);
  }
};