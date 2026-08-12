import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsEnum,
  IsDateString,
  MaxLength,
} from 'class-validator';
import { TaskStatus, TaskPriority } from '../entities/task.entity';

export class CreateTaskDto {
  @IsString()
  @IsNotEmpty({ message: 'Title is required' })
  @MaxLength(200, { message: 'Title must be 200 characters or fewer' })
  title: string;

  @IsOptional()
  @IsString()
  @MaxLength(2000, { message: 'Description must be 2000 characters or fewer' })
  description?: string;

  @IsOptional()
  @IsEnum(TaskStatus, { message: 'status must be todo, in_progress, or done' })
  status?: TaskStatus;

  @IsOptional()
  @IsEnum(TaskPriority, { message: 'priority must be low, medium, or high' })
  priority?: TaskPriority;

  @IsOptional()
  @IsDateString()
  dueDate?: string;

  @IsString()
  @IsNotEmpty({ message: 'ownerId is required (guest or user id)' })
  ownerId: string;
}
