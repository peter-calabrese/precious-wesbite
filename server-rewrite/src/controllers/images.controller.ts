import { GetObjectCommand, ListObjectsCommand } from "@aws-sdk/client-s3";
import { S3Config } from "../config/S3Config.js";
import type { Request, Response } from "express";
import type { ImageService } from "../services/images.service.js";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

export class ImagesController {
  constructor(private imageService: ImageService) {}
  private s3Client = new S3Config().S3Client();
  private R2_BUCKET_NAME = "anni";

  async getImageData(_: Request, res: Response) {
    try {
      const imageData = await this.imageService.getAllImageData();

      res.status(200).json(imageData);
    } catch (err) {
      console.error("getImageData error:", err); // 👈 add this
      res.status(500).json({ error: "Internal server error" });
    }
  }

  async getAllObjects(req: Request, res: Response) {
    try {
      const command = new ListObjectsCommand({ Bucket: this.R2_BUCKET_NAME });
      const data = await this.s3Client.send(command);
      res.json(data.Contents);
    } catch (err) {
      console.error(err);
      res.status(500).send("Error listing objects");
    }
  }

  async getUrl(req: Request, res: Response) {
    const { id } = req.params;
   res.status(200).json(await getSignedUrl(
      this.s3Client,
      new GetObjectCommand({
        Bucket: this.R2_BUCKET_NAME,
        Key: `images/${id}`,
      }),
      { expiresIn: 3600 },
    ))
  }
}
