import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Vacancy } from './entities/vacancy.entity';
import { CreateVacancyDto } from './dto/create-vacancy.dto';
import { UpdateVacancyDto } from './dto/update-vacancy.dto';

@Injectable()
export class VacanciesService {
    constructor(
        @InjectRepository(Vacancy)
        private readonly vacancyRepository: Repository<Vacancy>,
    ) { }

    async create(createVacancyDto: CreateVacancyDto): Promise<Vacancy> {
        const vacancy = this.vacancyRepository.create(createVacancyDto);
        return await this.vacancyRepository.save(vacancy);
    }

    async findAllActive(): Promise<Vacancy[]> {
        return await this.vacancyRepository.find({
            where: { isActive: true },
            order: { createdAt: 'DESC' },
        });
    }

    async findAll(): Promise<Vacancy[]> {
        return await this.vacancyRepository.find({
            order: { createdAt: 'DESC' },
        });
    }

    async update(id: string, updateVacancyDto: UpdateVacancyDto): Promise<Vacancy> {
        const vacancy = await this.findOne(id);
        Object.assign(vacancy, updateVacancyDto);
        return await this.vacancyRepository.save(vacancy);
    }

    async updateSlots(id: string, maxSlots: number): Promise<Vacancy> {
        const vacancy = await this.vacancyRepository.findOne({ where: { id } });
        if (!vacancy) {
            throw new Error('Vacancy not found');
        }
        vacancy.maxSlots = maxSlots;
        return await this.vacancyRepository.save(vacancy);
    }

    async updateStatus(id: string, isActive: boolean): Promise<Vacancy> {
        const vacancy = await this.vacancyRepository.findOne({ where: { id } });
        if (!vacancy) {
            throw new Error('Vacancy not found');
        }
        vacancy.isActive = isActive;
        return await this.vacancyRepository.save(vacancy);
    }

    async findOne(id: string): Promise<Vacancy> {
        const vacancy = await this.vacancyRepository.findOne({ where: { id } });
        if (!vacancy) {
            throw new Error('Vacancy not found');
        }
        return vacancy;
    }

    async remove(id: string): Promise<void> {
        const vacancy = await this.findOne(id);
        await this.vacancyRepository.remove(vacancy);
    }
}
