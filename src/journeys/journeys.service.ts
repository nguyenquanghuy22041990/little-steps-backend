import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateJourneyDto } from './dto/create-journey.dto';
import { UpdateJourneyDto } from './dto/update-journey.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class JourneysService {
  constructor(private prisma: PrismaService) {}

  async create(createJourneyDto: CreateJourneyDto, userId: string) {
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

  findAll(userId: string) {
    return this.prisma.journey.findMany({ 
      where: { user_id: userId },
      include: { child: true } 
    });
  }

  async findOne(id: string, userId: string) {
    const journey = await this.prisma.journey.findUnique({
      where: { id, user_id: userId },
      include: { child: true, milestones: { orderBy: { occurred_at: 'asc' } } },
    });
    if (!journey) throw new NotFoundException(`Journey not found`);
    return journey;
  }

  async update(id: string, updateJourneyDto: UpdateJourneyDto, userId: string) {
    const { start_date, end_date, ...rest } = updateJourneyDto;
    
    const existing = await this.prisma.journey.findUnique({ where: { id, user_id: userId } });
    if (!existing) throw new NotFoundException(`Journey not found`);

    return await this.prisma.journey.update({
      where: { id },
      data: {
        ...rest,
        ...(start_date && { start_date: new Date(start_date) }),
        ...(end_date && { end_date: new Date(end_date) }),
      },
    });
  }

  async remove(id: string, userId: string) {
    const existing = await this.prisma.journey.findUnique({ where: { id, user_id: userId } });
    if (!existing) throw new NotFoundException(`Journey not found`);

    return await this.prisma.journey.delete({ where: { id } });
  }
}
