import { IsEmail, IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class AuthCredentialsDto {
  @ApiProperty({ example: 'admin@google.com', description: 'User login email' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'password123', description: 'Must be strictly secure' })
  @IsString()
  @MinLength(6, { message: 'Password must be at least 6 characters long' })
  password: string;
}
