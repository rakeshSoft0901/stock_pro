import { IsBoolean, IsNotEmpty, IsOptional, IsString, MaxLength, MinLength } from "class-validator";

export class CreateIndustryDto {
  @IsNotEmpty()
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  name: string;
  
  @IsNotEmpty()
  sectorName: string;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}

export class UpdateIndustryDto {
  @IsNotEmpty()
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  name: string;
  
  @IsNotEmpty()
  @IsString()
  sectorName: string;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}