import { Global, Module } from '@nestjs/common';
import { PrismaService } from 'src/modules/prisma/prisma.service';

@Global() // Optional, makes PrismaService available globally
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}
