const express = require('express');
const router = express.Router();
const controller = require('../controllers/kuliahController');

router.get('/', controller.getAll);
router.post('/', controller.create);
router.put('/', controller.update);    
router.delete('/', controller.delete); 

module.exports = router;
