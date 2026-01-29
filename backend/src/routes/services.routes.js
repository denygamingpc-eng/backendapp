const router = require('express').Router();
const controller = require('../controllers/services.controller');
router.get('/', controller.getAllServices);
module.exports = router;