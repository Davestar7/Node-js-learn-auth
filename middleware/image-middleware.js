const multer = require("multer")
const path = require('path')

const storage = multer.diskStorage({
    destination : function(req, res, cd) {
        cd(null, "uploades/")
    },
    filename : function(req, file, cd) {
        cd(null, 
            file.fieldname + '-' + Date.now() + path.extname(file.originalname)
        )
    }
})

const fileFilter = (req, file, cb) => {
    if (file.mimetype.startsWith('image')) {
        cb(null, true)
    } else {
        cb(new Error('please upload image'))
    }
}

module.exports = multer({
    storage : storage,
    fileFilter : fileFilter,
    limits : 5 *1024 *1024
})