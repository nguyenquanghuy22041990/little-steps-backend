import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateMilestoneDto } from './dto/create-milestone.dto';
import { UpdateMilestoneDto } from './dto/update-milestone.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class MilestonesService {
  constructor(private prisma: PrismaService) {}

  async create(createMilestoneDto: CreateMilestoneDto) {
    const { occurred_at, sort_order, ...rest } = createMilestoneDto;
    
    // Auto calculate sort_order if not provided based on current count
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

  findAll(journey_id?: string) {
    return this.prisma.milestone.findMany({
      where: journey_id ? { journey_id } : undefined,
      orderBy: { occurred_at: 'desc' },
      include: { memories: { include: { media: true } } }
    });
  }

  async findOne(id: string) {
    const ms = await this.prisma.milestone.findUnique({
      where: { id },
      include: { memories: { include: { media: true }, orderBy: { occurred_at: 'asc' } } }
    });
    if (!ms) throw new NotFoundException('Milestone not found');
    return ms;
  }

  async update(id: string, updateMilestoneDto: UpdateMilestoneDto) {
    const { occurred_at, ...rest } = updateMilestoneDto;
    try {
      return await this.prisma.milestone.update({
        where: { id },
        data: {
          ...rest,
          ...(occurred_at && { occurred_at: new Date(occurred_at) }),
        },
      });
    } catch {
      throw new NotFoundException('Milestone not found');
    }
  }

  async remove(id: string) {
    try {
      return await this.prisma.milestone.delete({ where: { id } });
    } catch {
      throw new NotFoundException('Milestone not found');
    }
  }
}
