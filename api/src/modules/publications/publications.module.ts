import { Module } from '@nestjs/common';
import { PublicationsController } from 'src/modules/publications/publications.controller';
import { PublicationsService } from 'src/modules/publications/publications.service';

@Module({
  controllers: [PublicationsController],
  providers: [PublicationsService],
  exports: [PublicationsService],
})
export class PublicationsModule {}
