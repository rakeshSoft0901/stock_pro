import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type BookmarkDocument = HydratedDocument<Bookmark>;

@Schema({
  timestamps: true,
  versionKey: false,
  toJSON: {
    virtuals: true,
    transform: (_doc, ret) => ret,
  },
})
export class Bookmark {
  @Prop({
    required: [true, 'Bookmark name is required'],
    trim: true,
    minlength: [1, 'Bookmark name must be at least 1 character'],
    maxlength: [150, 'Bookmark name cannot exceed 150 characters'],
  })
  name: string;
}

export const BookmarkSchema = SchemaFactory.createForClass(Bookmark);

BookmarkSchema.virtual('items', {
  ref: 'BookmarkItem', // Model name
  localField: '_id', // Bookmark._id
  foreignField: 'bookmark_id', // BookmarkItem.bookmark_id
});
