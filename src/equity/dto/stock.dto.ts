import { IsBoolean, IsNotEmpty, IsOptional, IsString, MaxLength, MinLength } from "class-validator";

export class CreateStockDto {
  @IsNotEmpty()
  @IsString()
  @MinLength(1)
  @MaxLength(150)
  companyName: string;

  @IsNotEmpty()
  @IsString()
  sector: string;

  @IsNotEmpty()
  @IsString()
  industry: string;
  
  @IsNotEmpty()
  @IsString()
  @MinLength(1)
  @MaxLength(30)
  symbol: string;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}

export class UpdateStockDto {
  @IsNotEmpty()
  @IsString()
  @MinLength(1)
  @MaxLength(150)
  companyName: string;

  @IsNotEmpty()
  @IsString()
  sector: string;

  @IsNotEmpty()
  @IsString()
  industry: string;
  
  @IsNotEmpty()
  @IsString()
  @MinLength(1)
  @MaxLength(30)
  symbol: string;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}