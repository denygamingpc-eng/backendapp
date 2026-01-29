const db = require('../config/db');
const logger = require('../utils/logger');

exports.getAllServices = async (req, res, next) => {
  try {
    const query = 'SELECT id, title, description, icon FROM services WHERE active = $1 ORDER BY title ASC';
    const { rows } = await db.query(query, [true]);
    
    res.json({
      success: true,
      data: rows,
      message: "Serviços carregados com sucesso"
    });
  } catch (error) {
    logger.error(`Erro em getAllServices: ${error.message}`);
    next(error);
  }
};