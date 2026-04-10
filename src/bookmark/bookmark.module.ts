import { Module } from '@nestjs/common';
import { BookmarkService } from './bookmark.service';
import { BookmarkController } from './bookmark.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Bookmark, BookmarkSchema } from './bookmark.entity';
import { BookmarkItem, BookmarkItemSchema } from './bookmarkItem.entity';
import { Stock, StockSchema } from 'src/equity/schemas/stock.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Bookmark.name, schema: BookmarkSchema },
      { name: BookmarkItem.name, schema: BookmarkItemSchema },
      { name: Stock.name, schema: StockSchema },
    ]),
  ],
  providers: [BookmarkService],
  controllers: [BookmarkController],
})
export class BookmarkModule {}
