import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateMediaDto } from './dto/create-media.dto';
import { UpdateMediaDto } from './dto/update-media.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class MediaService {
  constructor(private prisma: PrismaService) {}

  async create(createMediaDto: CreateMediaDto) {
    const { sort_order, ...rest } = createMediaDto;
    
    let finalSortOrder = sort_order;
    if (finalSortOrder === undefined) {
      const count = await this.prisma.media.count({ where: { memory_id: rest.memory_id } });
      finalSortOrder = (count + 1) * 10;
    }

    const dataToSave = {
      ...rest,
      file_size: BigInt(rest.file_size),
      sort_order: finalSortOrder,
    };

    return this.prisma.media.create({
      data: dataToSave,
    });
  }

  findAll() {
    return this.prisma.media.findMany();
  }

  async findOne(id: string) {
    const media = await this.prisma.media.findUnique({ where: { id } });
    if (!media) throw new NotFoundException('Media not found');
    return media;
  }

  async update(id: string, updateMediaDto: UpdateMediaDto) {
    try {
      return await this.prisma.media.update({
        where: { id },
        data: updateMediaDto,
      });
    } catch {
      throw new NotFoundException('Media not found');
    }
  }

  async remove(id: string) {
    try {
      return await this.prisma.media.delete({ where: { id } });
    } catch {
      throw new NotFoundException('Media not found');
    }
  }
}
