import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
    constructor(
        private readonly usersService: UsersService,
        private readonly jwtService: JwtService,
    ) { }

    async register(registerDto: RegisterDto) {
        const { email, password, fullName } = registerDto;

        const user = await this.usersService.create(
            email,
            password,
            fullName,
            'coder',
        );

        // Remove password from response
        const { password: _, ...userWithoutPassword } = user;

        return {
            message: 'User registered successfully',
            user: userWithoutPassword,
        };
    }

    async login(loginDto: LoginDto) {
        const { email, password } = loginDto;

        // Find user
        const user = await this.usersService.findByEmail(email);

        if (!user) {
            throw new UnauthorizedException('Invalid credentials');
        }

        // Validate password
        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            throw new UnauthorizedException('Invalid credentials');
        }

        // Generate JWT token
        const payload = {
            sub: user.id,
            email: user.email,
            role: user.role.name,
        };

        const accessToken = this.jwtService.sign(payload);

        // Remove password from response
        const { password: _, ...userWithoutPassword } = user;

        return {
            message: 'Login successful',
            accessToken,
            user: userWithoutPassword,
        };
    }

    async validateUser(userId: string) {
        return await this.usersService.findById(userId);
    }
}
