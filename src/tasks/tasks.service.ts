import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { Task } from './entities/task.entity';

@Injectable()
export class TasksService {
  constructor(private prisma: PrismaService) {}

  async create(createTaskDto: CreateTaskDto): Promise<Task> {
    return this.prisma.task.create({
      data: createTaskDto,
    });
  }

  async findAll(done?: boolean, page?: number, limit?: number): Promise<Task[]> {
    const where = done !== undefined ? { done } : undefined;

    // Si ni page ni limit fournis : comportement inchangé (pas de pagination)
    if (page === undefined && limit === undefined) {
      return this.prisma.task.findMany({
        where,
        orderBy: { createdAt: 'desc' },
      });
    }

    // Si l'un des deux est fourni, on applique la pagination avec des valeurs par défaut
    const take = limit ?? 10; // default limit = 10
    const pageNum = page ?? 1;
    const skip = (pageNum - 1) * take;

    return this.prisma.task.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip,
      take,
    });
  }

  async findOne(id: number): Promise<Task> {
    const task = await this.prisma.task.findUnique({ where: { id } });
    if (!task) {
      throw new NotFoundException(`Tâche #${id} introuvable`);
    }
    return task;
  }

  async update(id: number, updateTaskDto: UpdateTaskDto): Promise<Task> {
    await this.findOne(id);
    return this.prisma.task.update({
      where: { id },
      data: updateTaskDto,
    });
  }

  async remove(id: number): Promise<Task> {
    await this.findOne(id);
    return this.prisma.task.delete({ where: { id } });
  }
}
