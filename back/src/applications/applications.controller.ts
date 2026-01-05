import { Controller, Post, Body, UseGuards, Get, Delete, Param, ParseUUIDPipe, Patch } from '@nestjs/common';
import {
    ApiTags,
    ApiOperation,
    ApiResponse,
    ApiBearerAuth,
    ApiSecurity,
} from '@nestjs/swagger';
import { ApplicationsService } from './applications.service';
import { CreateApplicationDto } from './dto/create-application.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { GetUser } from '../common/decorators/get-user.decorator';
import { ApiKeyGuard } from '../common/guards/api-key.guard';
import { UpdateApplicationStatusDto } from './dto/update-application-status.dto';

@ApiTags('Applications')
@ApiSecurity('api-key')
@UseGuards(ApiKeyGuard, JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
@Controller('applications')
export class ApplicationsController {
    constructor(private readonly applicationsService: ApplicationsService) { }

    @Post()
    @Roles('coder', 'agente')
    @ApiOperation({ summary: 'Apply for a vacancy (Coder only)' })
    @ApiResponse({
        status: 201,
        description: 'Application created successfully',
    })
    @ApiResponse({ status: 400, description: 'Validation error / Vacancy full / Max applications reached' })
    @ApiResponse({ status: 404, description: 'Vacancy not found' })
    @ApiResponse({ status: 409, description: 'Already applied' })
    async create(
        @Body() createApplicationDto: CreateApplicationDto,
        @GetUser() user: any,
    ) {
        return await this.applicationsService.create(
            user.id,
            createApplicationDto.vacancyId,
        );
    }

    @Get()
    @Roles('gestor', 'admin')
    @ApiOperation({ summary: 'List all applications (Gestor/Admin only)' })
    @ApiResponse({
        status: 200,
        description: 'List of applications with user and vacancy details',
    })
    async findAll() {
        return await this.applicationsService.findAll();
    }

    @Get('me')
    @Roles('coder', 'agente')
    @ApiOperation({ summary: 'List my applications (Coder only)' })
    @ApiResponse({ status: 200, description: 'List of my applications' })
    async findMyApplications(@GetUser() user: any) {
        return await this.applicationsService.findByUser(user.id);
    }

    @Get(':id')
    @Roles('coder', 'agente', 'gestor', 'admin')
    @ApiOperation({ summary: 'Get application details' })
    @ApiResponse({ status: 200, description: 'Application details' })
    @ApiResponse({ status: 404, description: 'Application not found' })
    async findOne(
        @Param('id', ParseUUIDPipe) id: string,
        @GetUser() user: any,
    ) {
        const application = await this.applicationsService.findOne(id);
        // If coder, check ownership
        if ((user.role.name === 'coder' || user.role.name === 'agente') && application.user.id !== user.id) {
            throw new Error('Forbidden'); // Will be caught or should throw ForbiddenException
        }
        return application;
    }

    @Patch(':id/status')
    @Roles('gestor', 'admin')
    @ApiOperation({ summary: 'Update application status (Gestor/Admin only)' })
    @ApiResponse({ status: 200, description: 'Status updated successfully' })
    @ApiResponse({ status: 404, description: 'Application not found' })
    async updateStatus(
        @Param('id', ParseUUIDPipe) id: string,
        @Body() updateStatusDto: UpdateApplicationStatusDto,
    ) {
        return await this.applicationsService.updateStatus(id, updateStatusDto.status);
    }

    @Delete(':id')
    @Roles('coder', 'agente', 'admin')
    @ApiOperation({ summary: 'Cancel application (Admin or Owner)' })
    @ApiResponse({ status: 200, description: 'Application cancelled successfully' })
    @ApiResponse({ status: 404, description: 'Application not found' })
    @ApiResponse({ status: 403, description: 'Forbidden' })
    async remove(
        @Param('id', ParseUUIDPipe) id: string,
        @GetUser() user: any,
    ) {
        await this.applicationsService.remove(id, user);
        return { message: 'Application cancelled successfully' };
    }
}
