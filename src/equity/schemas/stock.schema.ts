// src/equity/schemas/stock.schema.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Schema as MongooseSchema, Types } from 'mongoose';
import { Industry } from './industry.schema';
import { Sector } from './sector.schema';

export type StockDocument = HydratedDocument<Stock>;

@Schema({
  timestamps: true,
  versionKey: false,
  toJSON: {
    virtuals: true,
    transform: (_doc, ret) => ret,
  },
})
export class Stock {
  @Prop({
    required: [true, 'Stock name is required'],
    trim: true,
    minlength: [1, 'Stock name must be at least 1 character'],
    maxlength: [150, 'Stock name cannot exceed 150 characters'],
  })
  companyName: string;

  @Prop({
    type: MongooseSchema.Types.ObjectId,
    ref: Sector.name,
    required: [true, 'Sector reference is required'],
  })
  sector_id: Types.ObjectId;

  @Prop({
    type: MongooseSchema.Types.ObjectId,
    ref: Industry.name,
    required: [true, 'Industry reference is required'],
  })
  industry_id: Types.ObjectId;

  @Prop({
    required: [true, 'Symbol is required'],
    trim: true,
    unique: true,
  })
  symbol: string;

  @Prop({ default: true })
  isActive: boolean;
}

export const StockSchema = SchemaFactory.createForClass(Stock);
