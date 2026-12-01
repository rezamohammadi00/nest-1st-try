import { IsNumber, IsString, Min, MinLength } from 'class-validator';

export class UpdateCoffeeDto {
  @IsString()
  @MinLength(3)
  readonly name: string;

  @IsNumber() // -> requires a real number. This also makes the field required, because there is no @IsOptional()
  @Min(0) // -> allows zero and positive numbers.
  readonly price: number;
}

// the patch way
// import { PartialType } from '@nestjs/swagger';
// import { CreateCoffeeDto } from './create-coffee.dto.js';
// export class UpdateCoffeeDto extends PartialType(CreateCoffeeDto) {}
