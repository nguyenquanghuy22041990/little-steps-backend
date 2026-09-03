import { MemoriesService } from './memories.service';
import { CreateMemoryDto } from './dto/create-memory.dto';
import { UpdateMemoryDto } from './dto/update-memory.dto';
export declare class MemoriesController {
    private readonly memoriesService;
    constructor(memoriesService: MemoriesService);
    create(createMemoryDto: CreateMemoryDto): Promise<{
        description: string | null;
        title: string;
        id: string;
        created_at: Date;
        updated_at: Date;
        occurred_at: Date;
        milestone_id: string;
    }>;
    findAll(): import("@prisma/client").Prisma.PrismaPromise<{
        description: string | null;
        title: string;
        id: string;
        created_at: Date;
        updated_at: Date;
        occurred_at: Date;
        milestone_id: string;
    }[]>;
    findOne(id: string): Promise<{
        media: {
            type: string;
            id: string;
            created_at: Date;
            updated_at: Date;
            sort_order: number;
            memory_id: string;
            storage_key: string;
            mime_type: string;
            file_name: string;
            file_size: bigint;
            width: number | null;
            height: number | null;
            duration: import("@prisma/client-runtime-utils").Decimal | null;
        }[];
    } & {
        description: string | null;
        title: string;
        id: string;
        created_at: Date;
        updated_at: Date;
        occurred_at: Date;
        milestone_id: string;
    }>;
    update(id: string, updateMemoryDto: UpdateMemoryDto): Promise<{
        description: string | null;
        title: string;
        id: string;
        created_at: Date;
        updated_at: Date;
        occurred_at: Date;
        milestone_id: string;
    }>;
    remove(id: string): Promise<{
        description: string | null;
        title: string;
        id: string;
        created_at: Date;
        updated_at: Date;
        occurred_at: Date;
        milestone_id: string;
    }>;
}
