import { JourneysService } from './journeys.service';
import { CreateJourneyDto } from './dto/create-journey.dto';
import { UpdateJourneyDto } from './dto/update-journey.dto';
export declare class JourneysController {
    private readonly journeysService;
    constructor(journeysService: JourneysService);
    create(createJourneyDto: CreateJourneyDto, user: any): Promise<{
        type: string;
        description: string | null;
        title: string;
        user_id: string;
        start_date: Date | null;
        end_date: Date | null;
        id: string;
        created_at: Date;
        updated_at: Date;
    }>;
    findAll(user: any): import("@prisma/client").Prisma.PrismaPromise<({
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
        type: string;
        description: string | null;
        title: string;
        user_id: string;
        start_date: Date | null;
        end_date: Date | null;
        id: string;
        created_at: Date;
        updated_at: Date;
    })[]>;
    findOne(id: string, user: any): Promise<{
        child: {
            id: string;
            created_at: Date;
            updated_at: Date;
            name: string;
            journey_id: string;
            birthday: Date;
            avatar_storage_key: string | null;
        } | null;
        milestones: {
            description: string | null;
            title: string;
            id: string;
            created_at: Date;
            updated_at: Date;
            occurred_at: Date;
            journey_id: string;
            milestone_definition_id: string | null;
            sort_order: number;
        }[];
    } & {
        type: string;
        description: string | null;
        title: string;
        user_id: string;
        start_date: Date | null;
        end_date: Date | null;
        id: string;
        created_at: Date;
        updated_at: Date;
    }>;
    update(id: string, updateJourneyDto: UpdateJourneyDto, user: any): Promise<{
        type: string;
        description: string | null;
        title: string;
        user_id: string;
        start_date: Date | null;
        end_date: Date | null;
        id: string;
        created_at: Date;
        updated_at: Date;
    }>;
    remove(id: string, user: any): Promise<{
        type: string;
        description: string | null;
        title: string;
        user_id: string;
        start_date: Date | null;
        end_date: Date | null;
        id: string;
        created_at: Date;
        updated_at: Date;
    }>;
}
