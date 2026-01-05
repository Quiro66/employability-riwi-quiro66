import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsPositive, Min } from 'class-validator';

export class UpdateVacancySlotsDto {
    @ApiProperty({
        example: 10,
        description: 'New maximum number of slots',
    })
    @IsInt()
    @IsPositive()
    @Min(1)
    @IsNotEmpty()
    maxSlots: number;
}
