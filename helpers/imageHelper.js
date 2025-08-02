const config = require('../config/cloudinary');

const uploadToCloudinary = async(filePath) => {
    try {
        console.log(filePath)
        const upload = await config.uploader.upload(filePath)
        console.log(upload)
        return {
            url : upload.secure_url,
            publicId : upload.public_id
        }
    } catch (error) {
        console.error('error occured', error)
        throw new Error('error uploading file')
    }
}


module.exports = {
    uploadToCloudinary
}