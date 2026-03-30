import type { Request, Response } from "express";
import type { ImageService } from "../services/images.service.js";
export declare class ImagesController {
    private imageService;
    constructor(imageService: ImageService);
    private s3Client;
    private R2_BUCKET_NAME;
    getImageData(_: Request, res: Response): Promise<void>;
    getAllObjects(_: Request, res: Response): Promise<void>;
    getUrl(req: Request, res: Response): Promise<void>;
}
//# sourceMappingURL=images.controller.d.ts.map