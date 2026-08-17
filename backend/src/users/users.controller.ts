import { Controller, Get, Patch, Body } from '@nestjs/common';
import { UsersService } from './users.service';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('profile')
  async getProfile() {
    return this.usersService.getProfile();
  }

  @Patch('profile')
  async updateProfile(@Body() dto: UpdateUserDto) {
    return this.usersService.updateProfile(dto);
  }
}
