import { S3Client } from "@aws-sdk/client-s3";
export class S3Config {
    R2_ACCOUNT_ID = process.env.R2_ACCOUNT_ID;
    R2_ACCESS_KEY_ID = process.env.R2_ACCESS_KEY_ID;
    R2_SECRET_ACCESS_KEY = process.env.R2_SECRET_ACCESS_KEY;
    S3Client() {
        return new S3Client({
            region: "auto",
            endpoint: `https://${this.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
            credentials: {
                accessKeyId: this.R2_ACCESS_KEY_ID,
                secretAccessKey: this.R2_SECRET_ACCESS_KEY,
            },
        });
    }
}
//# sourceMappingURL=S3Config.js.map