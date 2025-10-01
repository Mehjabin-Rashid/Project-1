import multer from "multer";

const fileStorageEngine = multer.diskStorage({
    destination: (req, res, cb) =>{
        cb(null, "api-img__" + Date.now() + "__" + fileStorageEngine.originalname );
    },
});

let upload = multer({ storage: fileStorageEngine });

export default upload;