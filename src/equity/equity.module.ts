import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Sector, SectorSchema } from './schemas/sector.schema';
import { Industry, IndustrySchema } from './schemas/industry.schema';
import { Stock, StockSchema } from './schemas/stock.schema';
import { SectorService } from './services/sector.service';
import { IndustryService } from './services/industry.service';
import { StockService } from './services/stock.service';
import { SectorController } from './controllers/sector.controller';
import { NseDataService } from 'src/nse-data/nse-data.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Sector.name, schema: SectorSchema },
      { name: Industry.name, schema: IndustrySchema },
      { name: Stock.name, schema: StockSchema },
    ]),
  ],
  controllers: [SectorController],
  providers: [SectorService, IndustryService, StockService, NseDataService],
  exports: [],
})
export class EquityModule {}
