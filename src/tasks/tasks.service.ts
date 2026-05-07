import { Injectable } from '@nestjs/common';
import { TaskDTO } from './dto/task.dto';

@Injectable()
export class TasksService {
  private tasks: TaskDTO[] = [
    {
      id: 1,
      title: 'Setup Next.js & Tailwind',
      status: 'Done',
      priority: 'High',
      userId: 1,
    },
    {
      id: 2,
      title: 'Install shadcn/ui components',
      status: 'Done',
      priority: 'High',
      userId: 1,
    },
    {
      id: 3,
      title: 'Create Dashboard UI',
      status: 'In Progress',
      priority: 'Medium',
      userId: 2,
    },
    {
      id: 4,
      title: 'Implement Lazy Loading Chart',
      status: 'Todo',
      priority: 'Low',
      userId: 2,
    },
    {
      id: 5,
      title: 'Fetch Users API with error handling',
      status: 'In Progress',
      priority: 'High',
      userId: 3,
    },
    {
      id: 6,
      title: 'Design Empty State layout',
      status: 'Todo',
      priority: 'Medium',
      userId: 4,
    },
    {
      id: 7,
      title: 'Create Tasks Page',
      status: 'Done',
      priority: 'High',
      userId: 5,
    },
    {
      id: 8,
      title: 'Implement Pagination logic',
      status: 'Todo',
      priority: 'High',
      userId: 5,
    },
    {
      id: 9,
      title: "Add 'Load More' button",
      status: 'Todo',
      priority: 'Medium',
      userId: 1,
    },
    {
      id: 10,
      title: 'Setup json-server',
      status: 'Done',
      priority: 'High',
      userId: 1,
    },
    {
      id: 11,
      title: 'Fix ESLint errors',
      status: 'In Progress',
      priority: 'Medium',
      userId: 2,
    },
    {
      id: 12,
      title: 'Write unit tests for UI',
      status: 'Todo',
      priority: 'Low',
      userId: 3,
    },
    {
      id: 13,
      title: 'Review PR for Dashboard',
      status: 'Todo',
      priority: 'High',
      userId: 4,
    },
    {
      id: 14,
      title: 'Optimize images',
      status: 'Todo',
      priority: 'Low',
      userId: 5,
    },
    {
      id: 15,
      title: 'Deploy to Vercel',
      status: 'Todo',
      priority: 'High',
      userId: 1,
    },
    {
      id: 16,
      title: 'Update README.md',
      status: 'Done',
      priority: 'Low',
      userId: 2,
    },
    {
      id: 17,
      title: 'Fix memory leak in charts',
      status: 'In Progress',
      priority: 'High',
      userId: 3,
    },
    {
      id: 18,
      title: 'Add dark mode support',
      status: 'Todo',
      priority: 'Medium',
      userId: 4,
    },
    {
      id: 19,
      title: 'Refactor user authentication',
      status: 'Todo',
      priority: 'High',
      userId: 5,
    },
    {
      id: 20,
      title: 'Integrate payment gateway',
      status: 'Todo',
      priority: 'High',
      userId: 1,
    },
    {
      id: 21,
      title: 'Create marketing assets',
      status: 'In Progress',
      priority: 'Medium',
      userId: 2,
    },
    {
      id: 22,
      title: 'Setup CI/CD pipeline',
      status: 'Done',
      priority: 'High',
      userId: 3,
    },
    {
      id: 23,
      title: 'Write API documentation',
      status: 'Todo',
      priority: 'Low',
      userId: 4,
    },
    {
      id: 24,
      title: 'Optimize database queries',
      status: 'In Progress',
      priority: 'High',
      userId: 5,
    },
    {
      id: 25,
      title: 'Design new logo',
      status: 'Done',
      priority: 'Medium',
      userId: 1,
    },
    {
      id: 26,
      title: 'Implement search functionality',
      status: 'Todo',
      priority: 'High',
      userId: 2,
    },
    {
      id: 27,
      title: 'Fix responsive layout bugs',
      status: 'In Progress',
      priority: 'Medium',
      userId: 3,
    },
    {
      id: 28,
      title: 'Setup monitoring tools',
      status: 'Todo',
      priority: 'Low',
      userId: 4,
    },
    {
      id: 29,
      title: 'Conduct user testing',
      status: 'Todo',
      priority: 'High',
      userId: 5,
    },
    {
      id: 30,
      title: 'Prepare release notes',
      status: 'Todo',
      priority: 'Medium',
      userId: 1,
    },
  ];

  findAll(): TaskDTO[] {
    return this.tasks;
  }

  findById(id: number): TaskDTO | undefined {
    return this.tasks.find((task) => task.id === id);
  }

  findByCondition(predicate: (task: TaskDTO) => boolean) {
    return this.tasks.filter((task) => predicate(task));
  }
}
