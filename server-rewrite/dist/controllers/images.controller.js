import { GetObjectCommand, ListObjectsCommand } from "@aws-sdk/client-s3";
import { S3Config } from "../config/S3Config.js";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
export class ImagesController {
    imageService;
    constructor(imageService) {
        this.imageService = imageService;
    }
    s3Client = new S3Config().S3Client();
    R2_BUCKET_NAME = "anni";
    async getImageData(_, res) {
        try {
            const imageData = await this.imageService.getAllImageData();
            res.status(200).json(imageData);
        }
        catch (err) {
            console.error("getImageData error:", err); // 👈 add this
            res.status(500).json({ error: "Internal server error" });
        }
    }
    async getAllObjects(_, res) {
        try {
            const command = new ListObjectsCommand({ Bucket: this.R2_BUCKET_NAME });
            const data = await this.s3Client.send(command);
            res.json(data.Contents);
        }
        catch (err) {
            console.error(err);
            res.status(500).send("Error listing objects");
        }
    }
    async getUrl(req, res) {
        const { id } = req.params;
        res.status(200).json(await getSignedUrl(this.s3Client, new GetObjectCommand({
            Bucket: this.R2_BUCKET_NAME,
            Key: `images/${id}`,
        }), { expiresIn: 3600 }));
    }
}
//# sourceMappingURL=images.controller.js.map