import { S3Client,PutObjectCommand } from "@aws-sdk/client-s3";
import fs from "fs";
import { s3Client as s3 } from "./Client.js"


const uploadFileTos3= async()=>{
    const filename= fs.createReadStream("Screenshot.png");

    const command= new PutObjectCommand({
        Bucket:"personal-project-use",
        Key:"Screenshot.png",
        Body:filename
    })

    await s3.send(command);
    console.log("File Uploaded Successfylly");
}

uploadFileTos3()