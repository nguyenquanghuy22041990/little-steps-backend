import { CreateMemoryDto } from './dto/create-memory.dto';
import { UpdateMemoryDto } from './dto/update-memory.dto';
import { PrismaService } from '../prisma/prisma.service';
export declare class MemoriesService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createMemoryDto: CreateMemoryDto): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        description: string | null;
        title: string;
        occurred_at: Date;
        milestone_id: string;
    }>;
    findAll(): import("@prisma/client").Prisma.PrismaPromise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        description: string | null;
        title: string;
        occurred_at: Date;
        milestone_id: string;
    }[]>;
    findOne(id: string): Promise<{
        media: {
            id: string;
            created_at: Date;
            updated_at: Date;
            sort_order: number;
            type: string;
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
        id: string;
        created_at: Date;
        updated_at: Date;
        description: string | null;
        title: string;
        occurred_at: Date;
        milestone_id: string;
    }>;
    update(id: string, updateMemoryDto: UpdateMemoryDto): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        description: string | null;
        title: string;
        occurred_at: Date;
        milestone_id: string;
    }>;
    remove(id: string): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        description: string | null;
        title: string;
        occurred_at: Date;
        milestone_id: string;
    }>;
}
