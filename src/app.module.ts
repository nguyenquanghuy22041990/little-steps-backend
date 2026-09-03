import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { JourneysModule } from './journeys/journeys.module';
import { ChildrenModule } from './children/children.module';
import { MilestonesModule } from './milestones/milestones.module';
import { MemoriesModule } from './memories/memories.module';
import { MediaModule } from './media/media.module';
import { StorageModule } from './storage/storage.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [PrismaModule, JourneysModule, ChildrenModule, MilestonesModule, MemoriesModule, MediaModule, StorageModule, AuthModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
