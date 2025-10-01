import express from "express";
import cors from "cors";
import Upload from "./middleware/fileUpload.js";
import upload from "./middleware/fileUpload.js";

const app = express();
app.use(cors());
app.use(express.json({limit: "100mb" }));
app.post("./uploads", upload.array("file", 500), (req, res) =>{
    try{
        if (!req.files){
            return res.status(400).json({message: "No files were uploaded."});
        }

        res.status(200).json({message: "Files uploaded successfully.", files: req.files,});

    }catch(e){
        res.status(500).json({error: e.message});
    }
});

app.use("/get-uploads-file", express.static("uploads"));

export default app;