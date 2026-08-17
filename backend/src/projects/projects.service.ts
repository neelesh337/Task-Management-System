import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';

@Injectable()
export class ProjectsService {
  constructor(private prisma: PrismaService) {}

  private async getWorkspaceId() {
    const ws = await this.prisma.workspace.findFirst();
    if (!ws) {
      const user = await this.prisma.user.findFirst();
      const newWs = await this.prisma.workspace.create({
        data: {
          name: "Dexter's Workspace",
          slug: 'dexter-workspace',
          ownerId: user?.id,
        },
      });
      return newWs.id;
    }
    return ws.id;
  }

  async findAll() {
    const wsId = await this.getWorkspaceId();
    return this.prisma.project.findMany({
      where: { workspaceId: wsId },
      include: {
        _count: {
          select: { tasks: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const project = await this.prisma.project.findUnique({
      where: { id },
      include: { tasks: true },
    });
    if (!project) {
      throw new NotFoundException('Project not found');
    }
    return project;
  }

  async create(dto: CreateProjectDto) {
    const wsId = await this.getWorkspaceId();
    return this.prisma.project.create({
      data: {
        ...dto,
        workspaceId: wsId,
      },
    });
  }

  async update(id: string, dto: UpdateProjectDto) {
    await this.findOne(id);
    return this.prisma.project.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.project.delete({
      where: { id },
    });
  }
}
