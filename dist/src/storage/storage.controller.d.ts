import { StorageService } from './storage.service';
import { GetPresignedUrlDto } from './dto/get-presigned-url.dto';
export declare class StorageController {
    private readonly storageService;
    constructor(storageService: StorageService);
    getPresignedUrl(getPresignedUrlDto: GetPresignedUrlDto): Promise<{
        uploadUrl: string;
        storageKey: string;
    }>;
}
