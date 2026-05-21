import {
  IsBoolean,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreatePostDto {
  @IsNotEmpty({ message: 'Precisa de titulo' })
  @IsString({ message: 'Precisa ser uma string' })
  title!: string;

  @IsOptional()
  @IsString({ message: 'Precisa ser uma string' })
  content?: string;

  @IsOptional()
  @IsBoolean({ message: 'Precisa ser um booleano' })
  published?: boolean;

  @IsNotEmpty({ message: ' preciso do Author id ' })
  @IsNumber({}, { message: 'Precisa ser um número' })
  authorId!: number;
}