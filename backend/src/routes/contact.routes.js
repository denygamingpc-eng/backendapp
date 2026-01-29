const router = require('express').Router();
const controller = require('../controllers/contact.controller');
const rateLimit = require('../middlewares/rateLimit.middleware');
router.post('/', rateLimit, controller.sendMessage); // Rate limit específico para POST
module.exports = router;