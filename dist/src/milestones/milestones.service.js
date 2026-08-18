"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MilestonesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let MilestonesService = class MilestonesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createMilestoneDto) {
        const { occurred_at, sort_order, ...rest } = createMilestoneDto;
        let finalSortOrder = sort_order;
        if (finalSortOrder === undefined) {
            const count = await this.prisma.milestone.count({ where: { journey_id: rest.journey_id } });
            finalSortOrder = (count + 1) * 10;
        }
        return this.prisma.milestone.create({
            data: {
                ...rest,
                occurred_at: new Date(occurred_at),
                sort_order: finalSortOrder,
            },
        });
    }
    findAll(journey_id) {
        return this.prisma.milestone.findMany({
            where: journey_id ? { journey_id } : undefined,
            orderBy: { occurred_at: 'desc' },
            include: { memories: { include: { media: true } } }
        });
    }
    async findOne(id) {
        const ms = await this.prisma.milestone.findUnique({
            where: { id },
            include: { memories: { include: { media: true }, orderBy: { occurred_at: 'asc' } } }
        });
        if (!ms)
            throw new common_1.NotFoundException('Milestone not found');
        return ms;
    }
    async update(id, updateMilestoneDto) {
        const { occurred_at, ...rest } = updateMilestoneDto;
        try {
            return await this.prisma.milestone.update({
                where: { id },
                data: {
                    ...rest,
                    ...(occurred_at && { occurred_at: new Date(occurred_at) }),
                },
            });
        }
        catch {
            throw new common_1.NotFoundException('Milestone not found');
        }
    }
    async remove(id) {
        try {
            return await this.prisma.milestone.delete({ where: { id } });
        }
        catch {
            throw new common_1.NotFoundException('Milestone not found');
        }
    }
};
exports.MilestonesService = MilestonesService;
exports.MilestonesService = MilestonesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], MilestonesService);
//# sourceMappingURL=milestones.service.js.map