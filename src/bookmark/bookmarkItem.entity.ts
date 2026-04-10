import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Schema as MongooseSchema } from 'mongoose';
import { Bookmark } from './bookmark.entity';
import { Stock } from 'src/equity/schemas/stock.schema';

export type BookmarkDocument = HydratedDocument<BookmarkItem>;

@Schema({
  timestamps: true,
  versionKey: false,
  toJSON: {
    virtuals: true,
    transform: (_doc, ret) => ret,
  },
})
export class BookmarkItem {
  @Prop({
    type: MongooseSchema.Types.ObjectId,
    ref: Bookmark.name,
    required: [true, 'Bookmark reference is required'],
  })
  bookmark_id: MongooseSchema.Types.ObjectId;

  @Prop({
    type: MongooseSchema.Types.ObjectId,
    ref: Stock.name,
    required: [true, 'Stock reference is required'],
  })
  stock_id: MongooseSchema.Types.ObjectId;
}

export const BookmarkItemSchema = SchemaFactory.createForClass(BookmarkItem);
