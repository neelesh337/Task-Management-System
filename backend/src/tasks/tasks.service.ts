import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { CreateSubtaskDto } from './dto/create-subtask.dto';
import { CreateCommentDto } from './dto/create-comment.dto';

@Injectable()
export class TasksService {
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

  async findAll(projectId?: string, search?: string) {
    const wsId = await this.getWorkspaceId();
    const where: any = { workspaceId: wsId };

    if (projectId) {
      where.projectId = projectId;
    }

    if (search) {
      where.OR = [
        { title: { contains: search } },
        { description: { contains: search } },
      ];
    }

    return this.prisma.task.findMany({
      where,
      include: {
        subtasks: { orderBy: { createdAt: 'asc' } },
        labels: true,
        members: true,
        comments: { orderBy: { createdAt: 'desc' } },
        activities: { orderBy: { createdAt: 'desc' } },
        project: { select: { id: true, name: true } },
      },
      orderBy: { order: 'asc' },
    });
  }

  async findOne(id: string) {
    const task = await this.prisma.task.findUnique({
      where: { id },
      include: {
        subtasks: { orderBy: { createdAt: 'asc' } },
        labels: true,
        members: true,
        comments: { orderBy: { createdAt: 'desc' } },
        activities: { orderBy: { createdAt: 'desc' } },
        project: true,
      },
    });

    if (!task) {
      throw new NotFoundException('Task not found');
    }

    return task;
  }

  async create(dto: CreateTaskDto) {
    const wsId = await this.getWorkspaceId();
    const { labels, members, ...taskData } = dto;

    const task = await this.prisma.task.create({
      data: {
        ...taskData,
        workspaceId: wsId,
        labels: labels ? { create: labels.map((l) => ({ labelName: l })) } : undefined,
        members: members
          ? {
              create: members.map((m) => ({
                memberName: m.memberName,
                memberAvatar: m.memberAvatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${m.memberName}`,
              })),
            }
          : undefined,
      },
      include: {
        subtasks: true,
        labels: true,
        members: true,
        comments: true,
        activities: true,
      },
    });

    // Record activity
    await this.prisma.taskActivity.create({
      data: {
        taskId: task.id,
        user: 'You',
        action: 'created task',
        details: task.title,
      },
    });

    return task;
  }

  async update(id: string, dto: UpdateTaskDto) {
    const existing = await this.findOne(id);
    const { labels, members, ...taskData } = dto;

    if (dto.priority && dto.priority !== existing.priority) {
      await this.prisma.taskActivity.create({
        data: {
          taskId: id,
          user: 'You',
          action: `changed priority from ${existing.priority} to ${dto.priority}`,
          details: 'Priority updated',
        },
      });
    }

    if (dto.status && dto.status !== existing.status) {
      await this.prisma.taskActivity.create({
        data: {
          taskId: id,
          user: 'You',
          action: `changed status from ${existing.status} to ${dto.status}`,
          details: 'Status updated',
        },
      });
    }

    const updated = await this.prisma.task.update({
      where: { id },
      data: taskData,
      include: {
        subtasks: true,
        labels: true,
        members: true,
        comments: true,
        activities: true,
      },
    });

    return updated;
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.task.delete({ where: { id } });
  }

  async createSubtask(taskId: string, dto: CreateSubtaskDto) {
    await this.findOne(taskId);
    return this.prisma.subtask.create({
      data: {
        ...dto,
        taskId,
      },
    });
  }

  async updateSubtask(subtaskId: string, dto: Partial<CreateSubtaskDto>) {
    return this.prisma.subtask.update({
      where: { id: subtaskId },
      data: dto,
    });
  }

  async deleteSubtask(subtaskId: string) {
    return this.prisma.subtask.delete({
      where: { id: subtaskId },
    });
  }

  async addComment(taskId: string, dto: CreateCommentDto) {
    await this.findOne(taskId);
    const comment = await this.prisma.comment.create({
      data: {
        content: dto.content,
        userName: dto.userName || 'Dexter',
        userAvatar: dto.userAvatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=Dexter',
        taskId,
      },
    });

    await this.prisma.taskActivity.create({
      data: {
        taskId,
        user: dto.userName || 'You',
        action: 'posted a comment',
        details: dto.content,
      },
    });

    return comment;
  }
}
