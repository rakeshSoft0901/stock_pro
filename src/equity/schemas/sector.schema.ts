// src/equity/schemas/sector.schema.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type SectorDocument = HydratedDocument<Sector>;

@Schema({
  timestamps: true,
  versionKey: false,
  toJSON: {
    virtuals: true,
    transform: (_doc, ret) => ret,
  },
})
export class Sector {
  @Prop({
    required: [true, 'Sector name is required'],
    unique: true,
    trim: true,
    minlength: [2, 'Sector name must be at least 2 characters'],
    maxlength: [100, 'Sector name cannot exceed 100 characters'],
  })
  name: string;

  @Prop({ default: true })
  isActive: boolean;
}

export const SectorSchema = SchemaFactory.createForClass(Sector);
