import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiSecurity } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { GetUser } from '../common/decorators/get-user.decorator';

@ApiTags('Authentication')
@ApiSecurity('api-key')
@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Post('register')
    @ApiOperation({ summary: 'Register a new coder user' })
    @ApiResponse({
        status: 201,
        description: 'User successfully registered',
        schema: {
            example: {
                message: 'User registered successfully',
                user: {
                    id: '123e4567-e89b-12d3-a456-426614174000',
                    email: 'john.doe@example.com',
                    fullName: 'John Doe',
                    role: {
                        id: '123e4567-e89b-12d3-a456-426614174001',
                        name: 'coder',
                    },
                    createdAt: '2026-01-05T08:00:00.000Z',
                    updatedAt: '2026-01-05T08:00:00.000Z',
                },
            },
        },
    })
    @ApiResponse({ status: 409, description: 'Email already registered' })
    @ApiResponse({ status: 400, description: 'Validation error' })
    async register(@Body() registerDto: RegisterDto) {
        return await this.authService.register(registerDto);
    }

    @Post('login')
    @ApiOperation({ summary: 'Login with email and password' })
    @ApiResponse({
        status: 200,
        description: 'Login successful',
        schema: {
            example: {
                message: 'Login successful',
                accessToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
                user: {
                    id: '123e4567-e89b-12d3-a456-426614174000',
                    email: 'john.doe@example.com',
                    fullName: 'John Doe',
                    role: {
                        id: '123e4567-e89b-12d3-a456-426614174001',
                        name: 'coder',
                    },
                    createdAt: '2026-01-05T08:00:00.000Z',
                    updatedAt: '2026-01-05T08:00:00.000Z',
                },
            },
        },
    })
    @ApiResponse({ status: 401, description: 'Invalid credentials' })
    @ApiResponse({ status: 400, description: 'Validation error' })
    async login(@Body() loginDto: LoginDto) {
        return await this.authService.login(loginDto);
    }

    @Get('profile')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Get current user profile (requires JWT)' })
    @ApiResponse({
        status: 200,
        description: 'User profile retrieved successfully',
        schema: {
            example: {
                id: '123e4567-e89b-12d3-a456-426614174000',
                email: 'john.doe@example.com',
                role: 'coder',
            },
        },
    })
    @ApiResponse({ status: 401, description: 'Unauthorized - Invalid or missing JWT token' })
    getProfile(@GetUser() user: any) {
        return user;
    }

    @Get('admin-only')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles('admin')
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Admin only endpoint (test)' })
    @ApiResponse({ status: 200, description: 'Access granted' })
    @ApiResponse({ status: 403, description: 'Forbidden - Insufficient permissions' })
    adminOnly(@GetUser() user: any) {
        return {
            message: 'Welcome admin!',
            user,
        };
    }
}
