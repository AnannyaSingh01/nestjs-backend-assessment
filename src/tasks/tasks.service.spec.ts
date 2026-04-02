import { Test, TestingModule } from '@nestjs/testing';
import { TasksService } from './tasks.service';
import { Repository } from 'typeorm';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Task } from './task.entity';
import { NotFoundException } from '@nestjs/common';

const mockTasksRepository = () => ({
  find: jest.fn(),
  findOne: jest.fn(),
  create: jest.fn(),
  save: jest.fn(),
  delete: jest.fn(),
});

const mockUser = { id: 'user-id', email: 'test@test.com', passwordHash: '', createdAt: new Date(), updatedAt: new Date() };

describe('TasksService', () => {
  let tasksService: TasksService;
  let tasksRepository;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TasksService,
        { provide: getRepositoryToken(Task), useFactory: mockTasksRepository },
      ],
    }).compile();

    tasksService = module.get<TasksService>(TasksService);
    tasksRepository = module.get<Repository<Task>>(getRepositoryToken(Task));
  });

  describe('getTasks', () => {
    it('gets all tasks from the repository for a given user', async () => {
      tasksRepository.find.mockResolvedValue('someTasks');
      const result = await tasksService.getTasks({ limit: 10, offset: 0 }, mockUser);
      expect(tasksRepository.find).toHaveBeenCalledWith({ where: { user: { id: mockUser.id } }, take: 10, skip: 0 });
      expect(result).toEqual('someTasks');
    });
  });

  describe('getTaskById', () => {
    it('calls repository.findOne and returns the task', async () => {
      const mockTask = { id: 'task-id', title: 'Test', description: 'Test desc' };
      tasksRepository.findOne.mockResolvedValue(mockTask);
      const result = await tasksService.getTaskById('task-id', mockUser);
      expect(result).toEqual(mockTask);
    });

    it('throws an error if task is not found', async () => {
      tasksRepository.findOne.mockResolvedValue(null);
      await expect(tasksService.getTaskById('task-id', mockUser)).rejects.toThrow(NotFoundException);
    });
  });
});
