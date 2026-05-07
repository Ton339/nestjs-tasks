import { Controller, Get, Param, Query } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { TaskDTO } from './dto/task.dto';

@Controller('task')
export class TasksController {
  constructor(private taskService: TasksService) {}
  @Get()
  getTaskAll(@Query('title') taskTitle?: string): TaskDTO[] {
    if (taskTitle) {
      return this.taskService.findByCondition((task) =>
        task.title.includes(taskTitle),
      );
    }
    return this.taskService.findAll();
  }

  @Get(':id')
  getTaskById(@Param('id') id: string) {
    return this.taskService.findById(parseInt(id));
  }
}
