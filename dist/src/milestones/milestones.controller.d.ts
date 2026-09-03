import { MilestonesService } from './milestones.service';
import { CreateMilestoneDto } from './dto/create-milestone.dto';
import { UpdateMilestoneDto } from './dto/update-milestone.dto';
export declare class MilestonesController {
    private readonly milestonesService;
    constructor(milestonesService: MilestonesService);
    create(createMilestoneDto: CreateMilestoneDto): Promise<{
        description: string | null;
        title: string;
        id: string;
        created_at: Date;
        updated_at: Date;
        occurred_at: Date;
        journey_id: string;
        milestone_definition_id: string | null;
        sort_order: number;
    }>;
    findAll(journey_id?: string): import("@prisma/client").Prisma.PrismaPromise<({
        memories: ({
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
        })[];
    } & {
        description: string | null;
        title: string;
        id: string;
        created_at: Date;
        updated_at: Date;
        occurred_at: Date;
        journey_id: string;
        milestone_definition_id: string | null;
        sort_order: number;
    })[]>;
    findOne(id: string): Promise<{
        memories: ({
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
        })[];
    } & {
        description: string | null;
        title: string;
        id: string;
        created_at: Date;
        updated_at: Date;
        occurred_at: Date;
        journey_id: string;
        milestone_definition_id: string | null;
        sort_order: number;
    }>;
    update(id: string, updateMilestoneDto: UpdateMilestoneDto): Promise<{
        description: string | null;
        title: string;
        id: string;
        created_at: Date;
        updated_at: Date;
        occurred_at: Date;
        journey_id: string;
        milestone_definition_id: string | null;
        sort_order: number;
    }>;
    remove(id: string): Promise<{
        description: string | null;
        title: string;
        id: string;
        created_at: Date;
        updated_at: Date;
        occurred_at: Date;
        journey_id: string;
        milestone_definition_id: string | null;
        sort_order: number;
    }>;
}
