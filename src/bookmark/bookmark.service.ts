import { Injectable } from '@nestjs/common';
import { Bookmark, BookmarkDocument } from './bookmark.entity';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { Stock } from 'src/equity/schemas/stock.schema';
import { BookmarkItem } from './bookmarkItem.entity';
import { CreateBookmarkDto, CreateBookmarkItemDto } from './dto/bookmark.dto';

@Injectable()
export class BookmarkService {
  constructor(
    @InjectModel(Bookmark.name)
    private readonly bookmarkModel: Model<BookmarkDocument>,
    @InjectModel(Stock.name)
    private readonly stockModel: Model<Stock>,
    @InjectModel(BookmarkItem.name)
    private readonly bookmarkItemModel: Model<BookmarkItem>,
  ) {}

  createBookmark(createBookmarkDto: CreateBookmarkDto) {
    const bookmark = new this.bookmarkModel({ name: createBookmarkDto.name });
    return bookmark.save();
  }

  updateBookmark(id: string, createBookmarkDto: CreateBookmarkDto) {
    return this.bookmarkModel.findByIdAndUpdate(
      id,
      { name: createBookmarkDto.name },
      { new: true },
    );
  }

  async createBookmarkItem(
    bookmarkId: string,
    createBookmarkItemDto: CreateBookmarkItemDto,
  ) {
    const stock = await this.stockModel.findOne({
      symbol: createBookmarkItemDto.symbol,
    });
    if (!stock) {
      throw new Error('Stock not found');
    }

    const bookmark = await this.bookmarkModel.findById(bookmarkId);
    if (!bookmark) {
      throw new Error('Bookmark not found');
    }
    const bookmarkItem = new this.bookmarkItemModel({
      bookmark_id: bookmark._id,
      stock_id: stock._id,
    });
    return bookmarkItem.save();
  }

  async getBookmarks() {
    return await this.bookmarkModel.find();
  }

  async getBookmark(id: string) {
    return await this.bookmarkModel.findById(id).populate({
      path: 'items',
      populate: {
        path: 'stock_id', // optional (to get stock details)
      },
    });
  }

  async deleteBookmark(id: string) {
    return await this.bookmarkModel.findByIdAndDelete(id);
  }

  async deleteBookmarkItem(id: string) {
    return await this.bookmarkItemModel.findByIdAndDelete(id);
  }
}
