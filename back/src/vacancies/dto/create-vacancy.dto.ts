import { ApiProperty } from '@nestjs/swagger';
import {
    IsString,
    IsNotEmpty,
    IsNumber,
    IsPositive,
    IsInt,
    Min,
} from 'class-validator';

export class CreateVacancyDto {
    @ApiProperty({
        example: 'Senior Backend Developer',
        description: 'Job title',
    })
    @IsString()
    @IsNotEmpty()
    title: string;

    @ApiProperty({
        example: 'We are looking for an experienced NestJS developer...',
        description: 'Job description',
    })
    @IsString()
    @IsNotEmpty()
    description: string;

    @ApiProperty({
        example: 'Tech Corp',
        description: 'Company name',
    })
    @IsString()
    @IsNotEmpty()
    company: string;

    @ApiProperty({
        example: 'Remote',
        description: 'Job location',
    })
    @IsString()
    @IsNotEmpty()
    location: string;

    @ApiProperty({
        example: 'Node.js, NestJS, TypeScript, PostgreSQL',
        description: 'Required technologies',
    })
    @IsString()
    @IsNotEmpty()
    technologies: string;

    @ApiProperty({
        example: 'Senior',
        description: 'Seniority level',
    })
    @IsString()
    @IsNotEmpty()
    seniority: string;

    @ApiProperty({
        example: 'Communication, Teamwork, Problem Solving',
        description: 'Required soft skills',
    })
    @IsString()
    @IsNotEmpty()
    softSkills: string;

    @ApiProperty({
        example: 'remote',
        description: 'Work modality (remote, onsite, hybrid)',
        enum: ['remote', 'onsite', 'hybrid'],
    })
    @IsString()
    @IsNotEmpty()
    modality: string;

    @ApiProperty({
        example: 5000.0,
        description: 'Monthly salary',
    })
    @IsNumber()
    @IsPositive()
    salary: number;

    @ApiProperty({
        example: 5,
        description: 'Maximum number of application slots',
    })
    @IsInt()
    @IsPositive()
    @Min(1)
    maxSlots: number;
}
