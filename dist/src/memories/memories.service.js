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
exports.MemoriesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let MemoriesService = class MemoriesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createMemoryDto) {
        const { occurred_at, ...rest } = createMemoryDto;
        return this.prisma.memory.create({
            data: {
                ...rest,
                occurred_at: new Date(occurred_at),
            },
        });
    }
    findAll() {
        return this.prisma.memory.findMany();
    }
    async findOne(id) {
        const memory = await this.prisma.memory.findUnique({
            where: { id },
            include: { media: { orderBy: { sort_order: 'asc' } } }
        });
        if (!memory)
            throw new common_1.NotFoundException('Memory not found');
        return memory;
    }
    async update(id, updateMemoryDto) {
        const { occurred_at, ...rest } = updateMemoryDto;
        try {
            return await this.prisma.memory.update({
                where: { id },
                data: {
                    ...rest,
                    ...(occurred_at && { occurred_at: new Date(occurred_at) }),
                },
            });
        }
        catch {
            throw new common_1.NotFoundException('Memory not found');
        }
    }
    async remove(id) {
        try {
            return await this.prisma.memory.delete({ where: { id } });
        }
        catch {
            throw new common_1.NotFoundException('Memory not found');
        }
    }
};
exports.MemoriesService = MemoriesService;
exports.MemoriesService = MemoriesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], MemoriesService);
//# sourceMappingURL=memories.service.js.map