import { Type } from "class-transformer";
import {
  ArrayMaxSize,
  IsArray,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Matches,
  Max,
  MaxLength,
  Min,
  MinLength,
  ValidateNested,
} from "class-validator";

export class CreateOrderItemDto {
  @IsString()
  @MinLength(2)
  @MaxLength(160)
  productName!: string;

  @IsIn(["Neuf", "Occasion"])
  condition!: "Neuf" | "Occasion";

  @IsInt()
  @Min(1)
  @Max(20)
  quantity!: number;
}

export class CreateOrderDto {
  @IsString()
  @MinLength(2)
  @MaxLength(120)
  customerName!: string;

  @IsString()
  @Matches(/^(?:(?:\+|00)?229)?[\s\-().]*\d[\d\s\-().]{7,13}$/, {
    message: "Numéro de téléphone béninois invalide",
  })
  customerPhone!: string;

  @IsString()
  @MinLength(4)
  @MaxLength(240)
  deliveryAddress!: string;

  @IsString()
  @MinLength(2)
  @MaxLength(80)
  paymentPreference!: string;

  @IsOptional()
  @IsString()
  @MaxLength(120)
  deliverySlot?: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  note?: string;

  @IsOptional()
  @IsString()
  @MaxLength(32)
  promoCode?: string;

  @IsArray()
  @ArrayMaxSize(30)
  @ValidateNested({ each: true })
  @Type(() => CreateOrderItemDto)
  items!: CreateOrderItemDto[];
}
