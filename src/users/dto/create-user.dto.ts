import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CreateUserDto {
  @IsNotEmpty({ message: 'Email is required' })
  @IsEmail({}, { message: 'Invalid email address' })
  email: string;

  @IsOptional()
  @IsString({ message: 'Name must be a string' })
  @MaxLength(120, { message: 'Name must have at most 120 characters' })
  name?: string;

  @IsNotEmpty({ message: 'Password is required' })
  @MaxLength(255, {message: 'Passward must have at most 255 chacters'})
  @MinLength(6, {message: 'Password must have at least 5 characters'})
  password: string;
}
