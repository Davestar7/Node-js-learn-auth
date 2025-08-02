const Image = require('../models/image')
const {uploadToCloudinary} = require('../helpers/imageHelper')
const fs = require('fs')
const cloudinary = require('../config/cloudinary')

const uploadImage = async (req, res) => {
    
    if (!req.file) {
        return res.status(500).json({
            success : false,
            message : 'file path needed'
        })
    }

    const {url, publicId} = await uploadToCloudinary(req.file.path)

    try {
        const uploaded = await Image.create({
            url,
            publicId,
            uploadedBy : req.userInfo.userId
        })
        // fs.unlinkSync(req.file.path)

        res.status(201).json({
            success: true,
            message : 'image uploaded successfully',
            image: uploaded,
        })

    } catch (error) {
        res.status(400).json({
            success : false,
            message : "something went wong"
        })
    }
}

const getAllImage = async(req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const  limit = parseInt(req.query.limit) || 5;
        const skip = (page - 1) * limit;

        const sortBy = req.query.sortBy || 'createdAt';
        const sortOrder = req.query.sortOrder == "asc" ? 1 : -1;
        const totalImages = await Image.countDocuments();
        const totalPages = Math.ceil(totalImages / limit)

        const sortObj = {};
        sortObj[sortBy] =  sortOrder;

        const image = await Image.find().sort(sortObj).skip(skip).limit(limit)

        res.status(200).json({
            status : true,
            message : 'image found',
            totalPages: totalPages,
            currentPage : page,
            totalImages : totalImages,
            image,
        })
    } catch (error) {
        res.status(500).json({
            status : false,
            message : 'error geting images',
            error : error
        })
    }
   
}

const deleteImage = async(req, res) => {
    try {
        const DeleteImageId = req.params.id;
        const userId = req.userInfo.userId

        const theImage = await Image.findById(DeleteImageId)
        if (!theImage) {
            return res.status(404).json({
                status : false,
                message : 'image not found'
            })
        }

        if (theImage.uploadedBy.toString() !== userId) {
            return res.status(403).json({
                status : false,
                message : 'image not yours'
            })
        }

        await cloudinary.uploader.destroy(theImage.publicId)
        await Image.findByIdAndDelete(DeleteImageId)
        res.status(200).json({
            status : true,
            message : 'Image deleted successfully'
        })
    } catch (error) {
         res.status(500).json({
            status : false,
            message : 'error deleting images',
            error : error
        })
    }
}

module.exports = { uploadImage, getAllImage, deleteImage };