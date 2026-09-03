import { ChildrenService } from './children.service';
import { CreateChildDto } from './dto/create-child.dto';
import { UpdateChildDto } from './dto/update-child.dto';
export declare class ChildrenController {
    private readonly childrenService;
    constructor(childrenService: ChildrenService);
    create(createChildDto: CreateChildDto): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        name: string;
        journey_id: string;
        birthday: Date;
        avatar_storage_key: string | null;
    }>;
    findAll(journey_id?: string): import("@prisma/client").Prisma.PrismaPromise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        name: string;
        journey_id: string;
        birthday: Date;
        avatar_storage_key: string | null;
    }[]>;
    findOne(id: string): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        name: string;
        journey_id: string;
        birthday: Date;
        avatar_storage_key: string | null;
    }>;
    update(id: string, updateChildDto: UpdateChildDto): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        name: string;
        journey_id: string;
        birthday: Date;
        avatar_storage_key: string | null;
    }>;
    remove(id: string): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        name: string;
        journey_id: string;
        birthday: Date;
        avatar_storage_key: string | null;
    }>;
}
