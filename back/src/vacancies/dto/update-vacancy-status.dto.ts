import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsNotEmpty } from 'class-validator';

export class UpdateVacancyStatusDto {
    @ApiProperty({
        example: true,
        description: 'Vacancy active status',
    })
    @IsBoolean()
    @IsNotEmpty()
    isActive: boolean;
}
