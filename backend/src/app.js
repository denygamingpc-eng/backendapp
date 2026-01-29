const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const logger = require('./utils/logger');
const rateLimitMiddleware = require('./middlewares/rateLimit.middleware');

// Rotas
const servicesRoutes = require('./routes/services.routes');
const projectsRoutes = require('./routes/projects.routes'); // Crie este arquivo
const blogRoutes = require('./routes/blog.routes'); // Crie este arquivo
const reportsRoutes = require('./routes/reports.routes'); // Crie este arquivo
const contactRoutes = require('./routes/contact.routes');
const subscribeRoutes = require('./routes/subscribe.routes'); // Crie este arquivo

const app = express();

// Segurança
app.use(helmet());
app.use(cors({ origin: process.env.CORS_ORIGIN || '*' })); // Ajustar em produção estrita
app.use(express.json({ limit: '10kb' })); // Previne payload attacks
app.use(rateLimitMiddleware); // Global rate limit

// Logging de Request
app.use((req, res, next) => {
  logger.info(`${req.method} ${req.originalUrl} - IP: ${req.ip}`);
  next();
});

// Rotas da API
app.use('/services', servicesRoutes);
app.use('/projects', projectsRoutes); // Assumindo que você criou o arquivo de rota
app.use('/blog', blogRoutes); // Assumindo que você criou o arquivo de rota
app.use('/reports', reportsRoutes); // Assumindo que você criou o arquivo de rota
app.use('/contact', contactRoutes);
app.use('/subscribe', subscribeRoutes); // Assumindo que você criou o arquivo de rota

app.get('/health', async (req, res) => {
    const dbStatus = await require('./config/db').query('SELECT 1');
    res.json({ status: 'UP', db: dbStatus.rowCount === 1 ? 'OK' : 'ERROR', timestamp: new Date() });
});

// Error Handling Global
app.use((err, req, res, next) => {
  logger.error(err.stack);
  res.status(500).json({
    success: false,
    message: process.env.NODE_ENV === 'production' ? 'Erro interno do servidor' : err.message
  });
});

module.exports = app;