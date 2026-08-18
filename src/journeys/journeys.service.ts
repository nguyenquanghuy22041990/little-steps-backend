import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateJourneyDto } from './dto/create-journey.dto';
import { UpdateJourneyDto } from './dto/update-journey.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class JourneysService {
  constructor(private prisma: PrismaService) {}

  async create(createJourneyDto: CreateJourneyDto) {
    const { start_date, end_date, user_id, ...rest } = createJourneyDto;
    
    // Ensure user exists for V1 mockup
    const user = await this.prisma.user.findUnique({ where: { id: user_id } });
    if (!user) {
      await this.prisma.user.create({ data: { id: user_id } });
    }

    return this.prisma.journey.create({
      data: {
        ...rest,
        type: 'CHILD',
        user_id,
        start_date: start_date ? new Date(start_date) : null,
        end_date: end_date ? new Date(end_date) : null,
      },
    });
  }

  findAll() {
    return this.prisma.journey.findMany({ include: { child: true } });
  }

  async findOne(id: string) {
    const journey = await this.prisma.journey.findUnique({
      where: { id },
      include: { child: true, milestones: { orderBy: { occurred_at: 'asc' } } },
    });
    if (!journey) throw new NotFoundException(`Journey not found`);
    return journey;
  }

  async update(id: string, updateJourneyDto: UpdateJourneyDto) {
    const { start_date, end_date, ...rest } = updateJourneyDto;
    try {
      return await this.prisma.journey.update({
        where: { id },
        data: {
          ...rest,
          ...(start_date && { start_date: new Date(start_date) }),
          ...(end_date && { end_date: new Date(end_date) }),
        },
      });
    } catch {
      throw new NotFoundException(`Journey not found`);
    }
  }

  async remove(id: string) {
    try {
      return await this.prisma.journey.delete({ where: { id } });
    } catch {
      throw new NotFoundException(`Journey not found`);
    }
  }
}
