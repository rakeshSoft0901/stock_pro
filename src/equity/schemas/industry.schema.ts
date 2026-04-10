// src/equity/schemas/industry.schema.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Schema as MongooseSchema, Types } from 'mongoose';
import { Sector } from './sector.schema';

export type IndustryDocument = HydratedDocument<Industry>;

@Schema({
  timestamps: true,
  versionKey: false,
  toJSON: {
    virtuals: true,
    transform: (_doc, ret) => ret,
  },
})
export class Industry {
  @Prop({
    required: [true, 'Industry name is required'],
    trim: true,
    minlength: [2, 'Industry name must be at least 2 characters'],
    maxlength: [100, 'Industry name cannot exceed 100 characters'],
  })
  name: string;

  @Prop({
    type: MongooseSchema.Types.ObjectId,
    ref: Sector.name,
    required: [true, 'Sector reference is required'],
  })
  sector_id: Types.ObjectId;

  @Prop({ default: true })
  isActive: boolean;
}

export const IndustrySchema = SchemaFactory.createForClass(Industry);

// Compound unique: same industry name cannot exist in the same sector
IndustrySchema.index({ name: 1, sector_id: 1 }, { unique: true });
