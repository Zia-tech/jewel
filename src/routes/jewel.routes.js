const express = require('express');
const { createJewel, getAllJewel,getJewelById, updateJewel, deleteJewel } = require('../controller/jewel.controller');
const protect = require('../middleware/auth.middleware');
const uploadPhoto = require('../middleware/upload.middleware');
const router = express.Router();

router.post('/', protect,uploadPhoto, createJewel);
router.get('/', getAllJewel);
router.get('/:id',getJewelById);
router.put('/:id', protect, updateJewel);
router.delete('/:id', protect, deleteJewel);

module.exports = router;