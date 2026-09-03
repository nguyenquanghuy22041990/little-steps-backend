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
exports.JourneysService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let JourneysService = class JourneysService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createJourneyDto, userId) {
        const { start_date, end_date, user_id, ...rest } = createJourneyDto;
        return this.prisma.journey.create({
            data: {
                ...rest,
                type: 'CHILD',
                user_id: userId,
                start_date: start_date ? new Date(start_date) : null,
                end_date: end_date ? new Date(end_date) : null,
            },
        });
    }
    findAll(userId) {
        return this.prisma.journey.findMany({
            where: { user_id: userId },
            include: { child: true }
        });
    }
    async findOne(id, userId) {
        const journey = await this.prisma.journey.findUnique({
            where: { id, user_id: userId },
            include: { child: true, milestones: { orderBy: { occurred_at: 'asc' } } },
        });
        if (!journey)
            throw new common_1.NotFoundException(`Journey not found`);
        return journey;
    }
    async update(id, updateJourneyDto, userId) {
        const { start_date, end_date, ...rest } = updateJourneyDto;
        const existing = await this.prisma.journey.findUnique({ where: { id, user_id: userId } });
        if (!existing)
            throw new common_1.NotFoundException(`Journey not found`);
        return await this.prisma.journey.update({
            where: { id },
            data: {
                ...rest,
                ...(start_date && { start_date: new Date(start_date) }),
                ...(end_date && { end_date: new Date(end_date) }),
            },
        });
    }
    async remove(id, userId) {
        const existing = await this.prisma.journey.findUnique({ where: { id, user_id: userId } });
        if (!existing)
            throw new common_1.NotFoundException(`Journey not found`);
        return await this.prisma.journey.delete({ where: { id } });
    }
};
exports.JourneysService = JourneysService;
exports.JourneysService = JourneysService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], JourneysService);
//# sourceMappingURL=journeys.service.js.map