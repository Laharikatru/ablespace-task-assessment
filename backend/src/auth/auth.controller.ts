import { Controller, Post, Body } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { GuestLoginDto } from './dto/guest-login.dto';

@Controller('auth')
export class AuthController {
  // No password, no persistence beyond the frontend's own localStorage —
  // this issues a stable per-browser guest identity so tasks stay scoped
  // to "this guest" across a refresh, matching the brief's Guest Login flow.
  @Post('guest')
  guestLogin(@Body() dto: GuestLoginDto) {
    return {
      id: uuidv4(),
      name: dto.name,
      isGuest: true,
    };
  }
}
