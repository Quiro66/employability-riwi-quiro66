import { Test, TestingModule } from '@nestjs/testing';
import { ApplicationsService } from './applications.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Application } from './entities/application.entity';
import { Vacancy } from '../vacancies/entities/vacancy.entity';
import { User } from '../users/entities/user.entity';
import {
  BadRequestException,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';

describe('ApplicationsService', () => {
  let service: ApplicationsService;
  let applicationRepository;
  let vacancyRepository;
  let userRepository;

  const mockApplicationRepository = {
    findOne: jest.fn(),
    count: jest.fn(),
    create: jest.fn(),
    save: jest.fn(),
    find: jest.fn(),
    remove: jest.fn(),
  };

  const mockVacancyRepository = {
    findOne: jest.fn(),
  };

  const mockUserRepository = {
    findOne: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ApplicationsService,
        {
          provide: getRepositoryToken(Application),
          useValue: mockApplicationRepository,
        },
        {
          provide: getRepositoryToken(Vacancy),
          useValue: mockVacancyRepository,
        },
        {
          provide: getRepositoryToken(User),
          useValue: mockUserRepository,
        },
      ],
    }).compile();

    service = module.get<ApplicationsService>(ApplicationsService);
    applicationRepository = module.get(getRepositoryToken(Application));
    vacancyRepository = module.get(getRepositoryToken(Vacancy));
    userRepository = module.get(getRepositoryToken(User));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    const userId = 'user-uuid';
    const vacancyId = 'vacancy-uuid';

    it('should create an application successfully', async () => {
      mockVacancyRepository.findOne.mockResolvedValue({
        id: vacancyId,
        isActive: true,
        maxSlots: 5,
      });
      mockApplicationRepository.findOne.mockResolvedValue(null); // No existing application
      mockApplicationRepository.count
        .mockResolvedValueOnce(0) // Vacancy applications count
        .mockResolvedValueOnce(0); // User applications count
      mockUserRepository.findOne.mockResolvedValue({ id: userId });
      mockApplicationRepository.create.mockReturnValue({ userId, vacancyId });
      mockApplicationRepository.save.mockResolvedValue({ id: 'app-uuid', userId, vacancyId });

      const result = await service.create(userId, vacancyId);
      expect(result).toEqual({ id: 'app-uuid', userId, vacancyId });
    });

    it('should throw NotFoundException if vacancy not found', async () => {
      mockVacancyRepository.findOne.mockResolvedValue(null);
      await expect(service.create(userId, vacancyId)).rejects.toThrow(
        NotFoundException,
      );
    });

    it('should throw BadRequestException if vacancy is inactive', async () => {
      mockVacancyRepository.findOne.mockResolvedValue({
        id: vacancyId,
        isActive: false,
      });
      await expect(service.create(userId, vacancyId)).rejects.toThrow(
        BadRequestException,
      );
    });

    it('should throw ConflictException if user already applied', async () => {
      mockVacancyRepository.findOne.mockResolvedValue({
        id: vacancyId,
        isActive: true,
      });
      mockApplicationRepository.findOne.mockResolvedValue({ id: 'existing-app' });
      await expect(service.create(userId, vacancyId)).rejects.toThrow(
        ConflictException,
      );
    });

    it('should throw BadRequestException if vacancy is full', async () => {
      mockVacancyRepository.findOne.mockResolvedValue({
        id: vacancyId,
        isActive: true,
        maxSlots: 5,
      });
      mockApplicationRepository.findOne.mockResolvedValue(null);
      mockApplicationRepository.count.mockResolvedValue(5); // Full
      await expect(service.create(userId, vacancyId)).rejects.toThrow(
        BadRequestException,
      );
    });

    it('should throw BadRequestException if user has reached max applications', async () => {
      mockVacancyRepository.findOne.mockResolvedValue({
        id: vacancyId,
        isActive: true,
        maxSlots: 5,
      });
      mockApplicationRepository.findOne.mockResolvedValue(null);
      mockApplicationRepository.count
        .mockResolvedValueOnce(0) // Vacancy not full
        .mockResolvedValueOnce(3); // User has 3 applications
      await expect(service.create(userId, vacancyId)).rejects.toThrow(
        BadRequestException,
      );
    });
  });
});
