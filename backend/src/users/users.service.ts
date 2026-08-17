import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async getProfile() {
    const user = await this.prisma.user.findFirst({
      where: { email: 'dexter@gmail.com' },
    });
    if (!user) {
      throw new NotFoundException('User profile not found');
    }
    return user;
  }

  async updateProfile(dto: UpdateUserDto) {
    const user = await this.getProfile();
    return this.prisma.user.update({
      where: { id: user.id },
      data: dto,
    });
  }
}
