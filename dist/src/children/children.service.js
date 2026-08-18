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
exports.ChildrenService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let ChildrenService = class ChildrenService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createChildDto) {
        const { birthday, ...rest } = createChildDto;
        return this.prisma.child.create({
            data: {
                ...rest,
                birthday: new Date(birthday),
            },
        });
    }
    findAll(journey_id) {
        return this.prisma.child.findMany({
            where: journey_id ? { journey_id } : undefined,
        });
    }
    async findOne(id) {
        const child = await this.prisma.child.findUnique({ where: { id } });
        if (!child)
            throw new common_1.NotFoundException('Child not found');
        return child;
    }
    async update(id, updateChildDto) {
        const { birthday, ...rest } = updateChildDto;
        try {
            return await this.prisma.child.update({
                where: { id },
                data: {
                    ...rest,
                    ...(birthday && { birthday: new Date(birthday) }),
                },
            });
        }
        catch {
            throw new common_1.NotFoundException('Child not found');
        }
    }
    async remove(id) {
        try {
            return await this.prisma.child.delete({ where: { id } });
        }
        catch {
            throw new common_1.NotFoundException('Child not found');
        }
    }
};
exports.ChildrenService = ChildrenService;
exports.ChildrenService = ChildrenService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ChildrenService);
//# sourceMappingURL=children.service.js.map