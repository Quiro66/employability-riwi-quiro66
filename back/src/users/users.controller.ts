import { Controller, Get, Delete, Param, UseGuards, NotFoundException } from '@nestjs/common';
import {
    ApiTags,
    ApiOperation,
    ApiResponse,
    ApiBearerAuth,
    ApiSecurity,
} from '@nestjs/swagger';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { ApiKeyGuard } from '../common/guards/api-key.guard';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { ParseUUIDPipe } from '@nestjs/common';
import { Body, Post, Patch } from '@nestjs/common';

@ApiTags('Users')
@ApiSecurity('api-key')
@UseGuards(ApiKeyGuard, JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) { }

    @Get()
    @Roles('admin')
    @ApiOperation({ summary: 'List all users (Admin only)' })
    @ApiResponse({ status: 200, description: 'List of users' })
    async findAll() {
        return await this.usersService.findAll();
    }

    @Get(':id')
    @Roles('admin')
    @ApiOperation({ summary: 'Get user details (Admin only)' })
    @ApiResponse({ status: 200, description: 'User details' })
    @ApiResponse({ status: 404, description: 'User not found' })
    async findOne(@Param('id', ParseUUIDPipe) id: string) {
        const user = await this.usersService.findById(id);
        if (!user) {
            throw new NotFoundException('User not found');
        }
        return user;
    }

    @Post()
    @Roles('admin')
    @ApiOperation({ summary: 'Create a new user (Admin only)' })
    @ApiResponse({ status: 201, description: 'User created successfully' })
    @ApiResponse({ status: 409, description: 'Email already registered' })
    async create(@Body() createUserDto: CreateUserDto) {
        return await this.usersService.create(
            createUserDto.email,
            createUserDto.password,
            createUserDto.fullName,
            createUserDto.roleName,
        );
    }

    @Patch(':id')
    @Roles('admin')
    @ApiOperation({ summary: 'Update a user (Admin only)' })
    @ApiResponse({ status: 200, description: 'User updated successfully' })
    @ApiResponse({ status: 404, description: 'User not found' })
    async update(
        @Param('id', ParseUUIDPipe) id: string,
        @Body() updateUserDto: UpdateUserDto,
    ) {
        return await this.usersService.update(id, updateUserDto);
    }

    @Delete(':id')
    @Roles('admin')
    @ApiOperation({ summary: 'Delete a user (Admin only)' })
    @ApiResponse({ status: 200, description: 'User deleted successfully' })
    @ApiResponse({ status: 404, description: 'User not found' })
    async remove(@Param('id', ParseUUIDPipe) id: string) {
        await this.usersService.remove(id);
        return { message: 'User deleted successfully' };
    }
}
