export declare class StorageService {
    private s3Client;
    private bucketName;
    constructor();
    getPresignedUploadUrl(mimeType: string, extension: string, fileSize?: number): Promise<{
        uploadUrl: string;
        storageKey: string;
    }>;
}
