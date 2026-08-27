import { CreateMilestoneDto } from './dto/create-milestone.dto';
import { UpdateMilestoneDto } from './dto/update-milestone.dto';
import { PrismaService } from '../prisma/prisma.service';
export declare class MilestonesService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createMilestoneDto: CreateMilestoneDto): Promise<{
        title: string;
        description: string | null;
        id: string;
        created_at: Date;
        updated_at: Date;
        occurred_at: Date;
        journey_id: string;
        sort_order: number;
        milestone_definition_id: string | null;
    }>;
    findAll(journey_id?: string): import("@prisma/client").Prisma.PrismaPromise<({
        memories: ({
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
        })[];
    } & {
        title: string;
        description: string | null;
        id: string;
        created_at: Date;
        updated_at: Date;
        occurred_at: Date;
        journey_id: string;
        sort_order: number;
        milestone_definition_id: string | null;
    })[]>;
    findOne(id: string): Promise<{
        memories: ({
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
        })[];
    } & {
        title: string;
        description: string | null;
        id: string;
        created_at: Date;
        updated_at: Date;
        occurred_at: Date;
        journey_id: string;
        sort_order: number;
        milestone_definition_id: string | null;
    }>;
    update(id: string, updateMilestoneDto: UpdateMilestoneDto): Promise<{
        title: string;
        description: string | null;
        id: string;
        created_at: Date;
        updated_at: Date;
        occurred_at: Date;
        journey_id: string;
        sort_order: number;
        milestone_definition_id: string | null;
    }>;
    remove(id: string): Promise<{
        title: string;
        description: string | null;
        id: string;
        created_at: Date;
        updated_at: Date;
        occurred_at: Date;
        journey_id: string;
        sort_order: number;
        milestone_definition_id: string | null;
    }>;
}
