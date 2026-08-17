import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService) {}

  async guestLogin() {
    let user = await this.prisma.user.findFirst({
      where: { email: 'dexter@gmail.com' },
    });

    if (!user) {
      user = await this.prisma.user.create({
        data: {
          email: 'dexter@gmail.com',
          name: 'Dexter',
          title: 'Designer',
          username: 'Dexuser',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Dexter',
          role: 'Admin',
        },
      });
    }

    return {
      accessToken: 'guest-session-token-dexter',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        title: user.title,
        username: user.username,
        avatar: user.avatar,
        role: user.role,
      },
    };
  }

  async getMe() {
    return this.guestLogin();
  }
}
