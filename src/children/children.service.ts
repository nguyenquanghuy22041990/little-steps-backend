import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateChildDto } from './dto/create-child.dto';
import { UpdateChildDto } from './dto/update-child.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ChildrenService {
  constructor(private prisma: PrismaService) {}

  async create(createChildDto: CreateChildDto) {
    const { birthday, ...rest } = createChildDto;
    return this.prisma.child.create({
      data: {
        ...rest,
        birthday: new Date(birthday),
      },
    });
  }

  findAll(journey_id?: string) {
    return this.prisma.child.findMany({
      where: journey_id ? { journey_id } : undefined,
    });
  }

  async findOne(id: string) {
    const child = await this.prisma.child.findUnique({ where: { id } });
    if (!child) throw new NotFoundException('Child not found');
    return child;
  }

  async update(id: string, updateChildDto: UpdateChildDto) {
    const { birthday, ...rest } = updateChildDto;
    try {
      return await this.prisma.child.update({
        where: { id },
        data: {
          ...rest,
          ...(birthday && { birthday: new Date(birthday) }),
        },
      });
    } catch {
      throw new NotFoundException('Child not found');
    }
  }

  async remove(id: string) {
    try {
      return await this.prisma.child.delete({ where: { id } });
    } catch {
      throw new NotFoundException('Child not found');
    }
  }
}
