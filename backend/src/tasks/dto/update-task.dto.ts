import { PartialType, OmitType } from '@nestjs/mapped-types';
import { CreateTaskDto } from './create-task.dto';

// Every field optional for a PATCH, and ownerId excluded — a client should
// never be able to reassign a task's owner through an update payload.
export class UpdateTaskDto extends PartialType(
  OmitType(CreateTaskDto, ['ownerId'] as const),
) {}
