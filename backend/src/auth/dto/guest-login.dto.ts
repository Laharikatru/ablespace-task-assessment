import { IsString, IsNotEmpty, MaxLength } from 'class-validator';

export class GuestLoginDto {
  @IsString()
  @IsNotEmpty({ message: 'Display name is required' })
  @MaxLength(60, { message: 'Name must be 60 characters or fewer' })
  name: string;
}
