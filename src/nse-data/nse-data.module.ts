import { Module } from '@nestjs/common';
import { NseDataService } from './nse-data.service';

@Module({
  providers: [NseDataService],
  exports: [NseDataService]
})
export class NseDataModule {}
