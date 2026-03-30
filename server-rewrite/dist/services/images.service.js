import { prisma } from "../lib/prisma.js";
export class ImageService {
    getAllImageData() {
        return prisma.metadata.findMany({
            orderBy: { createdAt: 'asc' },
            select: {
                title: true,
                description: true,
                image: {
                    select: {
                        imageUrl: true,
                        imageTaken: true,
                    }
                }
            }
        });
    }
}
//# sourceMappingURL=images.service.js.map