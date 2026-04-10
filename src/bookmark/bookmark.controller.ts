import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { BookmarkService } from './bookmark.service';
import { CreateBookmarkDto, CreateBookmarkItemDto } from './dto/bookmark.dto';

@Controller('bookmark')
export class BookmarkController {
  constructor(private readonly bookmarkService: BookmarkService) {}

  @Get('/')
  getBookmarks() {
    return this.bookmarkService.getBookmarks();
  }

  @Get('/:id')
  getBookmark(@Param('id') id: string) {
    return this.bookmarkService.getBookmark(id);
  }

  @Post('/')
  createBookmark(@Body() createBookmarkDto: CreateBookmarkDto) {
    return this.bookmarkService.createBookmark(createBookmarkDto);
  }

  @Post('/:id/bookmark-item')
  createBookmarkItem(
    @Param('id') bookmarkId: string,
    @Body() createBookmarkItemDto: CreateBookmarkItemDto,
  ) {
    return this.bookmarkService.createBookmarkItem(
      bookmarkId,
      createBookmarkItemDto,
    );
  }

  @Delete('/:id')
  deleteBookmark(@Param('id') id: string) {
    return this.bookmarkService.deleteBookmark(id);
  }

  @Delete('/bookmark-item/:itemId')
  deleteBookmarkItem(@Param('itemId') itemId: string) {
    return this.bookmarkService.deleteBookmarkItem(itemId);
  }
}
