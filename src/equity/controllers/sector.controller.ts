import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { SectorService } from '../services/sector.service';
import { CreateSectorDto, UpdateSectorDto } from '../dto/sector.dto';

@Controller('equity/sectors')
export class SectorController {
  constructor(private readonly sectorService: SectorService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createSectorDto: CreateSectorDto) {
    return this.sectorService.create(createSectorDto);
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  findAll() {
    return this.sectorService.getAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.sectorService.findById(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateSectorDto) {
    return this.sectorService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.sectorService.remove(id);
  }
}

// "CH_SYMBOL": "ANANDRATHI",
// "CH_SERIES": "EQ",
// "mTIMESTAMP": "02-Apr-2026",
// "CH_PREVIOUS_CLS_PRICE": 3114.6,
// "CH_OPENING_PRICE": 3089.1,
// "CH_TRADE_HIGH_PRICE": 3224,
// "CH_TRADE_LOW_PRICE": 3052.6,
// "CH_LAST_TRADED_PRICE": 3200.1,
// "CH_CLOSING_PRICE": 3208.2,
// "VWAP": 3188.84,
// "CH_TOT_TRADED_QTY": 274350,
// "CH_TOT_TRADED_VAL": 874857096.8,
// "CH_TOTAL_TRADES": 21900,
// "CH_TIMESTAMP": "2026-04-01T18:30:00.000+00:00",
// "COP_DELIV_QTY": 122177,
// "COP_DELIV_PERC": 44.53

// date, vwap, total_traded_qty, total_trades, delivery_quantity, delivery_percentage
// volumePerTrade = CH_TOT_TRADED_QTY / CH_TOTAL_TRADES
// deliveryVolume = CH_TOT_TRADED_QTY * (COP_DELIV_PERC / 100)
// intradayVolume = CH_TOT_TRADED_QTY - COP_DELIV_QTY
// deliveryRatio = COP_DELIV_QTY / CH_TOT_TRADED_QTY
// vwapDeviation = (CH_LAST_TRADED_PRICE - VWAP) / VWAP * 100

// moneyFlow = CH_TOT_TRADED_QTY * CH_LAST_TRADED_PRICE
// deliveryMoneyFlow = COP_DELIV_QTY * CH_CLOSING_PRICE
// smartMoneyIndex = deliveryMoneyFlow / moneyFlow
