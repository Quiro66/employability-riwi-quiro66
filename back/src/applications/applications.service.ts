import {
    Injectable,
    NotFoundException,
    BadRequestException,
    ConflictException,
    ForbiddenException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Application } from './entities/application.entity';
import { UpdateApplicationStatusDto } from './dto/update-application-status.dto';
import { Vacancy } from '../vacancies/entities/vacancy.entity';
import { User } from '../users/entities/user.entity';

@Injectable()
export class ApplicationsService {
    constructor(
        @InjectRepository(Application)
        private readonly applicationRepository: Repository<Application>,
        @InjectRepository(Vacancy)
        private readonly vacancyRepository: Repository<Vacancy>,
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
    ) { }

    async create(userId: string, vacancyId: string): Promise<Application> {
        // 1. Check if vacancy exists and is active
        const vacancy = await this.vacancyRepository.findOne({
            where: { id: vacancyId },
        });

        if (!vacancy) {
            throw new NotFoundException('Vacancy not found');
        }

        if (!vacancy.isActive) {
            throw new BadRequestException('Vacancy is not active');
        }

        // 2. Check if user already applied
        const existingApplication = await this.applicationRepository.findOne({
            where: {
                user: { id: userId },
                vacancy: { id: vacancyId },
            },
        });

        if (existingApplication) {
            throw new ConflictException('You have already applied to this vacancy');
        }

        // 3. Check if vacancy has available slots
        const applicationsCount = await this.applicationRepository.count({
            where: { vacancy: { id: vacancyId } },
        });

        if (applicationsCount >= vacancy.maxSlots) {
            throw new BadRequestException('Vacancy is full');
        }

        // 4. Check if user has reached max applications (3)
        const userApplicationsCount = await this.applicationRepository.count({
            where: { user: { id: userId } },
        });

        if (userApplicationsCount >= 3) {
            throw new BadRequestException('You cannot have more than 3 active applications');
        }

        // 5. Create application
        const user = await this.userRepository.findOne({ where: { id: userId } });
        if (!user) {
            throw new NotFoundException('User not found');
        }

        const application = this.applicationRepository.create({
            user,
            vacancy,
        });

        return await this.applicationRepository.save(application);
    }

    async findAll(): Promise<Application[]> {
        return await this.applicationRepository.find({
            relations: ['user', 'vacancy'],
            order: { appliedAt: 'DESC' },
        });
    }

    async findOne(id: string): Promise<Application> {
        const application = await this.applicationRepository.findOne({
            where: { id },
            relations: ['user', 'vacancy'],
        });
        if (!application) {
            throw new NotFoundException('Application not found');
        }
        return application;
    }

    async findByUser(userId: string): Promise<Application[]> {
        return await this.applicationRepository.find({
            where: { user: { id: userId } },
            relations: ['vacancy'],
            order: { appliedAt: 'DESC' },
        });
    }

    async updateStatus(id: string, status: string): Promise<Application> {
        const application = await this.findOne(id);
        application.status = status;
        return await this.applicationRepository.save(application);
    }

    async remove(id: string, user: any): Promise<void> {
        const application = await this.applicationRepository.findOne({
            where: { id },
            relations: ['user'],
        });

        if (!application) {
            throw new NotFoundException('Application not found');
        }

        if (user.role !== 'admin' && application.user.id !== user.id) {
            throw new ForbiddenException(
                'You are not allowed to delete this application',
            );
        }

        await this.applicationRepository.remove(application);
    }
}
