import { JourneysService } from './journeys.service';
import { CreateJourneyDto } from './dto/create-journey.dto';
import { UpdateJourneyDto } from './dto/update-journey.dto';
export declare class JourneysController {
    private readonly journeysService;
    constructor(journeysService: JourneysService);
    create(createJourneyDto: CreateJourneyDto): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        type: string;
        description: string | null;
        title: string;
        user_id: string;
        start_date: Date | null;
        end_date: Date | null;
    }>;
    findAll(): import("@prisma/client").Prisma.PrismaPromise<({
        child: {
            id: string;
            created_at: Date;
            updated_at: Date;
            name: string;
            journey_id: string;
            birthday: Date;
            avatar_storage_key: string | null;
        } | null;
    } & {
        id: string;
        created_at: Date;
        updated_at: Date;
        type: string;
        description: string | null;
        title: string;
        user_id: string;
        start_date: Date | null;
        end_date: Date | null;
    })[]>;
    findOne(id: string): Promise<{
        milestones: {
            id: string;
            created_at: Date;
            updated_at: Date;
            sort_order: number;
            description: string | null;
            title: string;
            occurred_at: Date;
            journey_id: string;
            milestone_definition_id: string | null;
        }[];
        child: {
            id: string;
            created_at: Date;
            updated_at: Date;
            name: string;
            journey_id: string;
            birthday: Date;
            avatar_storage_key: string | null;
        } | null;
    } & {
        id: string;
        created_at: Date;
        updated_at: Date;
        type: string;
        description: string | null;
        title: string;
        user_id: string;
        start_date: Date | null;
        end_date: Date | null;
    }>;
    update(id: string, updateJourneyDto: UpdateJourneyDto): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        type: string;
        description: string | null;
        title: string;
        user_id: string;
        start_date: Date | null;
        end_date: Date | null;
    }>;
    remove(id: string): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        type: string;
        description: string | null;
        title: string;
        user_id: string;
        start_date: Date | null;
        end_date: Date | null;
    }>;
}
