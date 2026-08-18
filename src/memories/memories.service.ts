import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateMemoryDto } from './dto/create-memory.dto';
import { UpdateMemoryDto } from './dto/update-memory.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class MemoriesService {
  constructor(private prisma: PrismaService) {}

  async create(createMemoryDto: CreateMemoryDto) {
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

  async findOne(id: string) {
    const memory = await this.prisma.memory.findUnique({
      where: { id },
      include: { media: { orderBy: { sort_order: 'asc' } } }
    });
    if (!memory) throw new NotFoundException('Memory not found');
    return memory;
  }

  async update(id: string, updateMemoryDto: UpdateMemoryDto) {
    const { occurred_at, ...rest } = updateMemoryDto;
    try {
      return await this.prisma.memory.update({
        where: { id },
        data: {
          ...rest,
          ...(occurred_at && { occurred_at: new Date(occurred_at) }),
        },
      });
    } catch {
      throw new NotFoundException('Memory not found');
    }
  }

  async remove(id: string) {
    try {
      return await this.prisma.memory.delete({ where: { id } });
    } catch {
      throw new NotFoundException('Memory not found');
    }
  }
}
