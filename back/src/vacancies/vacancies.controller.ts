import {
    Controller,
    Post,
    Body,
    UseGuards,
    Get,
    Patch,
    Delete,
    Param,
    ParseUUIDPipe,
    NotFoundException,
} from '@nestjs/common';
import {
    ApiTags,
    ApiOperation,
    ApiResponse,
    ApiBearerAuth,
    ApiSecurity,
} from '@nestjs/swagger';
import { VacanciesService } from './vacancies.service';
import { CreateVacancyDto } from './dto/create-vacancy.dto';
import { UpdateVacancySlotsDto } from './dto/update-vacancy-slots.dto';
import { UpdateVacancyStatusDto } from './dto/update-vacancy-status.dto';
import { UpdateVacancyDto } from './dto/update-vacancy.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { ApiKeyGuard } from '../common/guards/api-key.guard';

@ApiTags('Vacancies')
@ApiSecurity('api-key')
@Controller('vacancies')
export class VacanciesController {
    constructor(private readonly vacanciesService: VacanciesService) { }

    @Post()
    @UseGuards(JwtAuthGuard, RolesGuard)
    @ApiBearerAuth()
    @Roles('gestor', 'admin')
    @ApiOperation({ summary: 'Create a new vacancy (Gestor/Admin only)' })
    @ApiResponse({
        status: 201,
        description: 'Vacancy created successfully',
        schema: {
            example: {
                id: '123e4567-e89b-12d3-a456-426614174000',
                title: 'Senior Backend Developer',
                description: 'We are looking for...',
                company: 'Tech Corp',
                location: 'Remote',
                salary: 5000.0,
                maxSlots: 5,
                isActive: true,
                createdAt: '2026-01-05T09:00:00.000Z',
                updatedAt: '2026-01-05T09:00:00.000Z',
            },
        },
    })
    @ApiResponse({ status: 403, description: 'Forbidden - Insufficient permissions' })
    @ApiResponse({ status: 400, description: 'Validation error' })
    async create(@Body() createVacancyDto: CreateVacancyDto) {
        return await this.vacanciesService.create(createVacancyDto);
    }

    @Get()
    @ApiOperation({ summary: 'List all active vacancies' })
    @ApiResponse({
        status: 200,
        description: 'List of active vacancies',
    })
    async findAll() {
        return await this.vacanciesService.findAllActive();
    }

    @Get('admin')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @ApiBearerAuth()
    @Roles('gestor', 'admin')
    @ApiOperation({ summary: 'List all vacancies (Gestor/Admin only)' })
    @ApiResponse({ status: 200, description: 'List of all vacancies' })
    async findAllAdmin() {
        return await this.vacanciesService.findAll();
    }

    @Patch(':id/slots')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @ApiBearerAuth()
    @Roles('gestor', 'admin')
    @ApiOperation({ summary: 'Update vacancy slots (Gestor/Admin only)' })
    @ApiResponse({ status: 200, description: 'Slots updated successfully' })
    @ApiResponse({ status: 404, description: 'Vacancy not found' })
    async updateSlots(
        @Param('id', ParseUUIDPipe) id: string,
        @Body() updateVacancySlotsDto: UpdateVacancySlotsDto,
    ) {
        try {
            return await this.vacanciesService.updateSlots(
                id,
                updateVacancySlotsDto.maxSlots,
            );
        } catch (error) {
            throw new NotFoundException(error.message);
        }
    }

    @Patch(':id/status')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @ApiBearerAuth()
    @Roles('gestor', 'admin')
    @ApiOperation({ summary: 'Update vacancy status (Gestor/Admin only)' })
    @ApiResponse({ status: 200, description: 'Status updated successfully' })
    @ApiResponse({ status: 404, description: 'Vacancy not found' })
    async updateStatus(
        @Param('id', ParseUUIDPipe) id: string,
        @Body() updateVacancyStatusDto: UpdateVacancyStatusDto,
    ) {
        try {
            return await this.vacanciesService.updateStatus(
                id,
                updateVacancyStatusDto.isActive,
            );
        } catch (error) {
            throw new NotFoundException(error.message);
        }
    }

    @Patch(':id')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @ApiBearerAuth()
    @Roles('gestor', 'admin')
    @ApiOperation({ summary: 'Update a vacancy (Gestor/Admin only)' })
    @ApiResponse({ status: 200, description: 'Vacancy updated successfully' })
    @ApiResponse({ status: 404, description: 'Vacancy not found' })
    async update(
        @Param('id', ParseUUIDPipe) id: string,
        @Body() updateVacancyDto: UpdateVacancyDto,
    ) {
        try {
            return await this.vacanciesService.update(id, updateVacancyDto);
        } catch (error) {
            throw new NotFoundException(error.message);
        }
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get vacancy details' })
    @ApiResponse({ status: 200, description: 'Vacancy details' })
    @ApiResponse({ status: 404, description: 'Vacancy not found' })
    async findOne(@Param('id', ParseUUIDPipe) id: string) {
        try {
            return await this.vacanciesService.findOne(id);
        } catch (error) {
            throw new NotFoundException(error.message);
        }
    }

    @Delete(':id')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @ApiBearerAuth()
    @Roles('gestor', 'admin')
    @ApiOperation({ summary: 'Delete a vacancy (Gestor/Admin only)' })
    @ApiResponse({ status: 200, description: 'Vacancy deleted successfully' })
    @ApiResponse({ status: 404, description: 'Vacancy not found' })
    async remove(@Param('id', ParseUUIDPipe) id: string) {
        try {
            await this.vacanciesService.remove(id);
            return { message: 'Vacancy deleted successfully' };
        } catch (error) {
            throw new NotFoundException(error.message);
        }
    }
}
