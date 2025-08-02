const { uploadImage, getAllImage, deleteImage } = require('../controllers/image_controlers')
const express = require('express')
const {adminMiddleware, adminCheck} = require('../middleware/adminMiddleware')
const multerMiddleware = require('../middleware/image-middleware')
const router = express.Router()

router.post("/upload", adminMiddleware, adminCheck, multerMiddleware.single('image'), uploadImage)
router.get('/images', adminMiddleware, getAllImage)
router.delete('/:id', adminMiddleware, adminCheck, deleteImage)

module.exports = router;