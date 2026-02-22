const express = require('express');
const foodController = require('../controller/food.controller');
const router = express.Router();
const authMiddleware = require('../middleware/auth.middleware');
const multer = require('multer');

const upload = multer({ storage: multer.memoryStorage() });

router.post('/', authMiddleware.authFoodPartnerMIddleware, upload.single('video'), foodController.createFood);
router.get('/', foodController.getFoodIteams);


module.exports = router;