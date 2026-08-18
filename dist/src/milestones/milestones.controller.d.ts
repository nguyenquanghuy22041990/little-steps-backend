import { MilestonesService } from './milestones.service';
import { CreateMilestoneDto } from './dto/create-milestone.dto';
import { UpdateMilestoneDto } from './dto/update-milestone.dto';
export declare class MilestonesController {
    private readonly milestonesService;
    constructor(milestonesService: MilestonesService);
    create(createMilestoneDto: CreateMilestoneDto): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        sort_order: number;
        description: string | null;
        title: string;
        occurred_at: Date;
        journey_id: string;
        milestone_definition_id: string | null;
    }>;
    findAll(journey_id?: string): import("@prisma/client").Prisma.PrismaPromise<({
        memories: ({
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
        })[];
    } & {
        id: string;
        created_at: Date;
        updated_at: Date;
        sort_order: number;
        description: string | null;
        title: string;
        occurred_at: Date;
        journey_id: string;
        milestone_definition_id: string | null;
    })[]>;
    findOne(id: string): Promise<{
        memories: ({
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
        })[];
    } & {
        id: string;
        created_at: Date;
        updated_at: Date;
        sort_order: number;
        description: string | null;
        title: string;
        occurred_at: Date;
        journey_id: string;
        milestone_definition_id: string | null;
    }>;
    update(id: string, updateMilestoneDto: UpdateMilestoneDto): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        sort_order: number;
        description: string | null;
        title: string;
        occurred_at: Date;
        journey_id: string;
        milestone_definition_id: string | null;
    }>;
    remove(id: string): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        sort_order: number;
        description: string | null;
        title: string;
        occurred_at: Date;
        journey_id: string;
        milestone_definition_id: string | null;
    }>;
}
