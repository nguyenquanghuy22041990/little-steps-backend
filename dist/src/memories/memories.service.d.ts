import { CreateMemoryDto } from './dto/create-memory.dto';
import { UpdateMemoryDto } from './dto/update-memory.dto';
import { PrismaService } from '../prisma/prisma.service';
export declare class MemoriesService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createMemoryDto: CreateMemoryDto): Promise<{
        title: string;
        description: string | null;
        id: string;
        created_at: Date;
        updated_at: Date;
        occurred_at: Date;
        milestone_id: string;
    }>;
    findAll(): import("@prisma/client").Prisma.PrismaPromise<{
        title: string;
        description: string | null;
        id: string;
        created_at: Date;
        updated_at: Date;
        occurred_at: Date;
        milestone_id: string;
    }[]>;
    findOne(id: string): Promise<{
        media: {
            id: string;
            created_at: Date;
            updated_at: Date;
            type: string;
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
        title: string;
        description: string | null;
        id: string;
        created_at: Date;
        updated_at: Date;
        occurred_at: Date;
        milestone_id: string;
    }>;
    update(id: string, updateMemoryDto: UpdateMemoryDto): Promise<{
        title: string;
        description: string | null;
        id: string;
        created_at: Date;
        updated_at: Date;
        occurred_at: Date;
        milestone_id: string;
    }>;
    remove(id: string): Promise<{
        title: string;
        description: string | null;
        id: string;
        created_at: Date;
        updated_at: Date;
        occurred_at: Date;
        milestone_id: string;
    }>;
}
