import { Controller, Post, Get } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('guest')
  async guestLogin() {
    return this.authService.guestLogin();
  }

  @Post('google')
  async googleLogin() {
    return this.authService.guestLogin();
  }

  @Get('me')
  async getMe() {
    return this.authService.getMe();
  }
}
