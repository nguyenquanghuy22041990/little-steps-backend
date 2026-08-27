import { CreateJourneyDto } from './dto/create-journey.dto';
import { UpdateJourneyDto } from './dto/update-journey.dto';
import { PrismaService } from '../prisma/prisma.service';
export declare class JourneysService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createJourneyDto: CreateJourneyDto): Promise<{
        start_date: Date | null;
        end_date: Date | null;
        user_id: string;
        title: string;
        description: string | null;
        id: string;
        created_at: Date;
        updated_at: Date;
        type: string;
    }>;
    findAll(): import("@prisma/client").Prisma.PrismaPromise<({
        child: {
            id: string;
            created_at: Date;
            updated_at: Date;
            name: string;
            birthday: Date;
            journey_id: string;
            avatar_storage_key: string | null;
        } | null;
    } & {
        start_date: Date | null;
        end_date: Date | null;
        user_id: string;
        title: string;
        description: string | null;
        id: string;
        created_at: Date;
        updated_at: Date;
        type: string;
    })[]>;
    findOne(id: string): Promise<{
        child: {
            id: string;
            created_at: Date;
            updated_at: Date;
            name: string;
            birthday: Date;
            journey_id: string;
            avatar_storage_key: string | null;
        } | null;
        milestones: {
            title: string;
            description: string | null;
            id: string;
            created_at: Date;
            updated_at: Date;
            occurred_at: Date;
            journey_id: string;
            sort_order: number;
            milestone_definition_id: string | null;
        }[];
    } & {
        start_date: Date | null;
        end_date: Date | null;
        user_id: string;
        title: string;
        description: string | null;
        id: string;
        created_at: Date;
        updated_at: Date;
        type: string;
    }>;
    update(id: string, updateJourneyDto: UpdateJourneyDto): Promise<{
        start_date: Date | null;
        end_date: Date | null;
        user_id: string;
        title: string;
        description: string | null;
        id: string;
        created_at: Date;
        updated_at: Date;
        type: string;
    }>;
    remove(id: string): Promise<{
        start_date: Date | null;
        end_date: Date | null;
        user_id: string;
        title: string;
        description: string | null;
        id: string;
        created_at: Date;
        updated_at: Date;
        type: string;
    }>;
}
