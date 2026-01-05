import {
    Injectable,
    ConflictException,
    NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { Role } from './entities/role.entity';
import { UpdateUserDto } from './dto/update-user.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
        @InjectRepository(Role)
        private readonly roleRepository: Repository<Role>,
    ) { }

    async create(
        email: string,
        password: string,
        fullName: string,
        roleName: string = 'coder',
    ): Promise<User> {
        // Check if user already exists
        const existingUser = await this.userRepository.findOne({
            where: { email },
        });

        if (existingUser) {
            throw new ConflictException('Email already registered');
        }

        // Get role
        const role = await this.roleRepository.findOne({
            where: { name: roleName },
        });

        if (!role) {
            throw new NotFoundException(`Role ${roleName} not found`);
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const user = this.userRepository.create({
            email,
            password: hashedPassword,
            fullName,
            role,
        });

        return await this.userRepository.save(user);
    }

    async findByEmail(email: string): Promise<User | null> {
        return await this.userRepository.findOne({
            where: { email },
            relations: ['role'],
        });
    }

    async findById(id: string): Promise<User | null> {
        return await this.userRepository.findOne({
            where: { id },
            relations: ['role'],
        });
    }

    async findAll(): Promise<User[]> {
        return await this.userRepository.find({
            relations: ['role'],
            order: { createdAt: 'DESC' },
        });
    }

    async update(id: string, updateUserDto: UpdateUserDto): Promise<User> {
        const user = await this.findById(id);
        if (!user) {
            throw new NotFoundException('User not found');
        }

        if (updateUserDto.email && updateUserDto.email !== user.email) {
            const existingUser = await this.findByEmail(updateUserDto.email);
            if (existingUser) {
                throw new ConflictException('Email already registered');
            }
            user.email = updateUserDto.email;
        }

        if (updateUserDto.fullName) {
            user.fullName = updateUserDto.fullName;
        }

        if (updateUserDto.password) {
            user.password = await bcrypt.hash(updateUserDto.password, 10);
        }

        if (updateUserDto.roleName) {
            const role = await this.roleRepository.findOne({
                where: { name: updateUserDto.roleName },
            });
            if (!role) {
                throw new NotFoundException(`Role ${updateUserDto.roleName} not found`);
            }
            user.role = role;
        }

        return await this.userRepository.save(user);
    }

    async remove(id: string): Promise<void> {
        const user = await this.findById(id);
        if (!user) {
            throw new NotFoundException('User not found');
        }
        await this.userRepository.remove(user);
    }
}
