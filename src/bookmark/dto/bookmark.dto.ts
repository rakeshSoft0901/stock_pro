import { IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';

export class CreateBookmarkDto {
  @IsString()
  @IsNotEmpty({ message: 'Bookmark name is required' })
  @MinLength(1, { message: 'Bookmark name must be at least 1 character' })
  @MaxLength(150, { message: 'Bookmark name cannot exceed 150 characters' })
  name: string;
}

export class UpdateBookmarkDto {
  @IsString()
  @IsNotEmpty({ message: 'Bookmark name is required' })
  @MinLength(1, { message: 'Bookmark name must be at least 1 character' })
  @MaxLength(150, { message: 'Bookmark name cannot exceed 150 characters' })
  name: string;
}

export class CreateBookmarkItemDto {
  @IsString()
  @IsNotEmpty({ message: 'Stock symbol is required' })
  @MinLength(1, { message: 'Stock symbol must be at least 1 character' })
  @MaxLength(10, { message: 'Stock symbol cannot exceed 10 characters' })
  symbol: string;
}
