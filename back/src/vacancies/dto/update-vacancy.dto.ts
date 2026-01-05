import { IsString, IsOptional, IsNumber, IsPositive, IsInt, IsBoolean, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export enum VacancyModality {
    REMOTE = 'remote',
    ONSITE = 'onsite',
    HYBRID = 'hybrid',
}

export class UpdateVacancyDto {
    @ApiProperty({ example: 'Senior Backend Developer', required: false })
    @IsString()
    @IsOptional()
    title?: string;

    @ApiProperty({ example: 'We are looking for...', required: false })
    @IsString()
    @IsOptional()
    description?: string;

    @ApiProperty({ example: 'Tech Corp', required: false })
    @IsString()
    @IsOptional()
    company?: string;

    @ApiProperty({ example: 'Remote', required: false })
    @IsString()
    @IsOptional()
    location?: string;

    @ApiProperty({ example: 5000, required: false })
    @IsNumber()
    @IsPositive()
    @IsOptional()
    salary?: number;

    @ApiProperty({ example: 5, required: false })
    @IsInt()
    @IsPositive()
    @IsOptional()
    maxSlots?: number;

    @ApiProperty({ example: true, required: false })
    @IsBoolean()
    @IsOptional()
    isActive?: boolean;

    @ApiProperty({ example: 'Node.js, NestJS', required: false })
    @IsString()
    @IsOptional()
    technologies?: string;

    @ApiProperty({ example: 'Senior', required: false })
    @IsString()
    @IsOptional()
    seniority?: string;

    @ApiProperty({ example: 'Leadership', required: false })
    @IsString()
    @IsOptional()
    softSkills?: string;

    @ApiProperty({ enum: VacancyModality, example: 'remote', required: false })
    @IsEnum(VacancyModality)
    @IsOptional()
    modality?: VacancyModality;
}
